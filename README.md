# JobTrack – Job Application Management System

JobTrack is a full-stack web application that helps users organize, track, and manage their job and internship applications in one place.

It provides a centralized dashboard to monitor application statistics and allows users to add, view, update, delete, search, and filter job applications.

## Features

- **Dashboard:** View total applications and status-wise statistics.
- **Add Application:** Record company name, job role, location, application date, job type, status, and notes.
- **View Applications:** Display all saved job applications in a structured table.
- **Edit Application:** Update previously saved application details.
- **Delete Application:** Remove applications with confirmation.
- **Search:** Search applications by company name or job role.
- **Filter:** Filter applications by status.
- **Loading Indicators:** Display feedback during data loading and saving.
- **Notifications:** Show success and error messages.
- **Responsive Layout:** Support different screen sizes.

## Technology Stack

| Part | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Testing | Postman |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
JobTrack-MERN/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   ├── .gitignore
│   ├── package.json
│   └── index.html
│
├── screenshots/
│   ├── dashboard.png
│   ├── applications.png
│   ├── add-application.png
│   ├── add-application_2.png
│   ├── edit-application.png
│   └── search_and_filter.png
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ishravansankpal/JobTrack-MERN.git
cd JobTrack-MERN
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

Start the backend development server:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

Make sure MongoDB is running before starting the backend.

## API Documentation

Base URL:

`http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a new application |
| GET | `/` | Get all applications |
| GET | `/:id` | Get an application by ID |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |
| GET | `/stats` | Get dashboard statistics |

### Search and Filtering

Search by company name or job role:

`GET /api/applications?search=TCS`

Filter by application status:

`GET /api/applications?status=Interview`

Combine search and filtering:

`GET /api/applications?search=Java&status=Applied`

### Application Fields

- `company`
- `role`
- `location`
- `applicationDate`
- `type` – Internship or Full-Time
- `status` – Applied, Interview, Selected, or Rejected
- `notes` – Optional

## Testing

Backend APIs were tested using Postman, and frontend functionality was tested through the browser.

The following operations were tested:

- Creating job applications.
- Retrieving all applications.
- Retrieving an application using its ID.
- Updating application details.
- Deleting applications.
- Searching by company and job role.
- Filtering by application status.
- Retrieving dashboard statistics.
- Verifying dashboard updates after application changes.

## Screenshots

### 1. Dashboard

![JobTrack Dashboard](screenshots/dashboard.png)

### 2. Applications List

![Applications List](screenshots/applications.png)

### 3. Add Application Form

![Add Application Form](screenshots/add-application.png)

### 4. Application Added Successfully

![Application Added Successfully](screenshots/add-application_2.png)

### 5. Edit Application Form

![Edit Application Form](screenshots/edit-application.png)

### 6. Search and Filter

![Search and Filter](screenshots/search_and_filter.png)

## AI Development Tool – Code0

Document the actual Code0 activities performed during development here. Include the task, how Code0 assisted, what was independently verified, and the outcome.

## Current Limitations

- No user authentication or individual user accounts.
- Uses a local MongoDB database by default.
- No cloud deployment configured.

## Future Improvements

- User authentication and authorization.
- Cloud database integration.
- Application deadline reminders.
- Data export functionality.

## Author

Developed as a full-stack project to practice frontend development, backend API development, and database integration.

**Project:** JobTrack – Job Application Management System