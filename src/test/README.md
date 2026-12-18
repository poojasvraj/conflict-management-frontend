Conflict-Resolved Data Update System (FSD-47)

Project Overview

The Conflict-Resolved Data Update System is a web application that enables multiple authenticated users to manage shared records while preventing accidental overwrites during concurrent updates.

The system uses optimistic concurrency control with version checking. If a user attempts to update an outdated record, the backend rejects the update with HTTP 409 Conflict and records the conflict for administrator review.

Technology Stack

Frontend

- React
- JavaScript
- Vite
- HTML5
- CSS3
- Axios
- React Router

Backend

- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data MongoDB
- REST APIs
- Swagger / OpenAPI

Database

- MongoDB Atlas

Main Features

- User registration and login
- JWT-based authentication
- Role-based access control (USER and ADMIN)
- Shared record creation, viewing, editing, and deletion
- Optimistic concurrency control
- Atomic version validation
- HTTP 409 conflict detection
- Conflict history persistence
- Admin dashboard
- Protected routes
- Logout functionality

Application URLs

Component| URL
Frontend| http://localhost:5173
Backend| http://localhost:8082
Swagger UI| http://localhost:8082/swagger-ui/index.html

Frontend Setup

Navigate to the frontend project directory:

cd conflict-resolved-frontend

Install dependencies:

npm install

Configure ".env":

VITE_API_BASE_URL=http://localhost:8082

Start the frontend:

npm run dev

Backend Setup

Navigate to the backend project directory.

Configure the MongoDB connection and JWT secret using environment variables or your local configuration.

Run the application:

mvn spring-boot:run

The backend runs on port 8082.

API Endpoints

Authentication

Method| Endpoint| Description
POST| /api/auth/register| Register user
POST| /api/auth/login| Authenticate user

Records

Method| Endpoint| Description
POST| /api/records| Create record
GET| /api/records| Get all records
GET| /api/records/{id}| Get record by ID
PUT| /api/records/{id}| Update record with version checking
DELETE| /api/records/{id}| Delete record (ADMIN)

Administration

Method| Endpoint| Description
GET| /api/admin/records| View all records
GET| /api/admin/conflicts| View conflict history
GET| /api/admin/conflicts/{id}| View conflict details

Conflict Resolution Mechanism

Each record contains a version number.

When a user opens a record, the frontend stores its current version.

When the user submits an update, the frontend sends the expected version to the backend.

The backend performs an atomic MongoDB update using the record ID and expected version.

- If the version matches, the update succeeds and the version increments.
- If the version does not match, the update is rejected with HTTP 409 Conflict.
- The failed update is recorded in conflict history.
- The user can reload the latest version and retry.

Testing Results

The following tests were successfully performed:

1. User registration and authentication.
2. JWT-based authorization.
3. Shared record creation and retrieval.
4. Record update and version increment.
5. Concurrent editing using two browser sessions.
6. Stale update rejection with HTTP 409.
7. Conflict history retrieval through the ADMIN API.
8. Logout and protected-route testing.
9. ADMIN dashboard verification.

Project Status

Core frontend, backend, authentication, record management, optimistic concurrency control, conflict history, and admin dashboard workflows have been implemented and tested.

Security Notes

- Never commit JWT tokens, passwords, database credentials, or secret keys.
- Keep environment files containing secrets out of Git.
- Use environment variables for sensitive configuration.