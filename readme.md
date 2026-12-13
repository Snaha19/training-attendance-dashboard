# Assignment 112 – Training Attendance Dashboard

## Project Overview

The Training Attendance Dashboard is a web-based application designed to manage and monitor employee training attendance.

It displays employee training records, calculates attendance percentages, and visually highlights employees whose attendance is below the required 80% threshold.

The application uses a Node.js and Express.js backend with an SQLite database.

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite (`node:sqlite`)
- **API Testing:** Postman

## Features

- Display all employee training records.
- Calculate attendance percentages automatically.
- Highlight attendance below 80%.
- Update employee attendance through an Update button.
- Validate employee IDs.
- Prevent attendance from exceeding total scheduled sessions.
- Prevent duplicate attendance entries for the same employee on the same day.
- Display appropriate API response messages.

## Project Structure

```text
training-attendance-dashboard/
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── postman/
│   └── Training Attendance Dashboard.postman_collection.json
│
├── .gitignore
├── app.db
├── database.js
├── package.json
├── package-lock.json
├── README.md
├── LEARNING_NOTES.md
└── server.js
```

## Technologies and Their Roles

- **HTML:** Structures the dashboard.
- **CSS:** Styles the dashboard and attendance indicators.
- **JavaScript:** Handles frontend interactions and communicates with the backend API.
- **Node.js:** Provides the JavaScript runtime for the backend.
- **Express.js:** Handles HTTP requests and API routes.
- **SQLite:** Stores employee training and attendance records.
- **Postman:** Used to send API requests and verify responses.

## Setup and Execution

### Prerequisites

- Node.js installed.
- npm installed (included with Node.js).

### Installation

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Open the terminal in the project directory.
4. Install the required dependencies:

```bash
npm install
```

### Run the Application

```bash
node server.js
```

Open the following URL in your browser:

`http://localhost:3000`

The application initializes the SQLite database and required tables when necessary.

## API Endpoints

### 1. GET /api/training

Retrieves all employee training records from the database.

### 2. POST /api/attendance-update

Updates an employee's attended session count by one and records the attendance date.

**Example JSON request:**

```json
{
  "id": 2
}
```

## API Response Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully. |
| 400 Bad Request | Invalid employee ID or all sessions completed. |
| 404 Not Found | Employee does not exist. |
| 409 Conflict | Attendance has already been marked for the day. |
| 500 Internal Server Error | Unexpected server-side error. |

## Attendance Calculation

Attendance Percentage = (Sessions Attended / Total Sessions) × 100

- **Below 80%:** Red highlight – Below Target.
- **80% or above:** On Track.

## API Testing with Postman

A Postman collection is included in the `postman` folder.

Collection file:

`Training Attendance Dashboard.postman_collection.json`

The collection contains saved requests for:

- Retrieving all employee records using GET.
- Updating employee attendance using POST.

The backend API was also checked for invalid employee IDs, non-existing employees, and duplicate attendance requests.

To run the Postman requests:

1. Start the application.
2. Import the collection JSON file into Postman.
3. Send the saved requests.

## Assumptions

- Each Update button click represents one additional attended training session.
- An employee cannot attend more sessions than the total sessions scheduled.
- An employee's attendance can only be marked once per day.
- Five sample employee records are provided for demonstration.

## Assignment Information

- **Assignment ID:** 112
- **Assignment Name:** The Training Attendance Dashboard
