
const express = require('express');

const db = require('./database');

const app = express();
app.use(express.json());
app.use(express.static('public'));
const PORT = 3000;



app.get('/api/training', (req, res) => {
    const employees = db.prepare(
        'SELECT * FROM training_attendance'
    ).all();

    res.json(employees);
});



app.post('/api/attendance-update', (req, res) => {
    const employeeId = req.body?.id;

    if (!Number.isInteger(employeeId) || employeeId <= 0) {
        return res.status(400).json({
            error: 'A valid employee ID is required'
        });
    }

    // Get today's date in the server's local timezone
    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');

    try {
        db.exec('BEGIN IMMEDIATE');

        const employee = db.prepare(
            'SELECT * FROM training_attendance WHERE id = ?'
        ).get(employeeId);

        if (!employee) {
            db.exec('ROLLBACK');
            return res.status(404).json({
                error: 'Employee not found'
            });
        }

        const existingRecord = db.prepare(`
            SELECT id FROM attendance_records
            WHERE employee_id = ? AND attendance_date = ?
        `).get(employeeId, today);

        if (existingRecord) {
            db.exec('ROLLBACK');
            return res.status(409).json({
                error: 'Attendance has already been marked today'
            });
        }

        if (employee.sessions_attended >= employee.total_sessions) {
            db.exec('ROLLBACK');
            return res.status(400).json({
                error: 'All training sessions are already completed'
            });
        }

        db.prepare(`
            INSERT INTO attendance_records (employee_id, attendance_date)
            VALUES (?, ?)
        `).run(employeeId, today);

        db.prepare(`
            UPDATE training_attendance
            SET sessions_attended = sessions_attended + 1
            WHERE id = ?
        `).run(employeeId);

        db.exec('COMMIT');

        res.json({
            message: 'Attendance marked successfully'
        });

    } catch (error) {
        db.exec('ROLLBACK');
        console.error('Attendance update error:', error);

        res.status(500).json({
            error: 'Unable to update attendance'
        });
    }
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
