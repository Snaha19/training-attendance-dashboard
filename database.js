
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('app.db');

console.log('Database connected successfully');

// Create the table
db.exec(`
    CREATE TABLE IF NOT EXISTS training_attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        employee_name TEXT NOT NULL,
        sessions_attended INTEGER NOT NULL,
        total_sessions INTEGER NOT NULL
    )
`);
// Store individual attendance records
db.exec(`
    CREATE TABLE IF NOT EXISTS attendance_records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        employee_id INTEGER NOT NULL,
        attendance_date TEXT NOT NULL,
        FOREIGN KEY (employee_id) REFERENCES training_attendance(id),
        UNIQUE (employee_id, attendance_date)
    )
`);

console.log('Training attendance table created');

// Check existing records
const count = db.prepare(
    'SELECT COUNT(*) AS count FROM training_attendance'
).get();

// Insert sample records only if table is empty
if (count.count === 0) {
    db.exec(`
        INSERT INTO training_attendance
        (employee_name, sessions_attended, total_sessions)
        VALUES
        ('Rahul', 9, 10),
        ('Priya', 7, 10),
        ('Amit', 8, 10),
        ('Sneha', 10, 10),
        ('Rohit', 5, 10)
    `);

    console.log('Five sample records inserted');
}

// Export database connection
module.exports = db;
