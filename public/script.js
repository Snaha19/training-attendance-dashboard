
const employeeList = document.getElementById('employee-list');
const message = document.getElementById('message');

// Get employee records from the backend
async function loadEmployees() {
    try {
        const response = await fetch('/api/training');

        if (!response.ok) {
            throw new Error('Unable to load employee records');
        }

        const employees = await response.json();

        employeeList.innerHTML = '';

        employees.forEach(employee => {
            const percentage =
                (employee.sessions_attended / employee.total_sessions) * 100;

            const isLow = percentage < 80;

            const row = document.createElement('tr');

            if (isLow) {
                row.classList.add('low-attendance');
            }

            row.innerHTML = `
                <td>${employee.employee_name}</td>

                <td>
                    ${employee.sessions_attended}/${employee.total_sessions}
                </td>

                <td>
                    ${percentage.toFixed(1)}%
                    <div class="progress">
                        <div class="progress-bar"
                             style="width: ${percentage}%">
                        </div>
                    </div>
                </td>

                <td class="status ${isLow ? 'low' : 'good'}">
                    ${isLow ? 'Below Target' : 'On Track'}
                </td>

                <td>
                    <button
                        onclick="updateAttendance(${employee.id})"
                        ${employee.sessions_attended >= employee.total_sessions ? 'disabled' : ''}>
                        Update
                    </button>
                </td>
            `;

            employeeList.appendChild(row);
        });

        message.textContent = `${employees.length} employee records loaded`;

    } catch (error) {
        message.textContent = error.message;
    }
}

// Increase attendance for an employee
async function updateAttendance(id) {
    try {
        const response = await fetch('/api/attendance-update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: id })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error);
        }

        message.textContent = result.message;

        // Reload records to show updated attendance
        await loadEmployees();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Load employee records when the page opens
loadEmployees();
