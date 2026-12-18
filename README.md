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
│   │
│   ├── controllers/
│   │   └── applicationController.js
│   │
│   ├── models/
│   │   └── Application.js
│   │
│   ├── routes/
│   │   └── applicationRoutes.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── .gitignore
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobTrack-MERN
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder using `.env.example` as a reference.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL displayed in the terminal, usually:

`http://localhost:5173`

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

Backend APIs were tested using Postman.

The following operations were tested during development:

- Creating job applications.
- Retrieving all applications.
- Retrieving an application using its ID.
- Updating application details.
- Deleting an application.
- Searching by company and job role.
- Filtering by application status.
- Retrieving dashboard statistics.

Frontend functionality was tested through the browser.

## Screenshots

Application screenshots will be added here.

Suggested screenshots:

1. Dashboard
2. Applications List
3. Add Application Form
4. Edit Application Form
5. Search and Filter

## Code0 Usage

Document the actual Code0 VS Code Extension activities performed during development here.

Add genuine activity descriptions or screenshots before submission.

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
