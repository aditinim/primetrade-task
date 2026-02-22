# Primetrade Frontend Developer Assignment

## Overview

This project is a full-stack web application built as part of the Frontend Developer Intern assignment.
It demonstrates frontend engineering skills along with backend integration, authentication, and scalable architecture.

The application includes secure authentication and a task management dashboard with full CRUD functionality.

---

## Tech Stack

### Frontend

* React.js (Vite)
* TailwindCSS
* React Router
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication
* bcrypt (Password Hashing)

---

## Features Implemented

### Authentication

* User Registration (JWT-based)
* User Login
* Protected Routes
* Logout functionality
* Password hashing using bcrypt
* Token validation middleware

### Dashboard

* Display logged-in user profile
* Create Task
* Read Tasks
* Update Task Status
* Delete Task
* Search & Filter Tasks

### Security

* JWT authentication middleware
* Password hashing
* Route protection
* Input validation
* Structured error handling

---

## Project Structure

```
primetrade-task/
 ├── client/     # React Frontend
 └── server/     # Node.js Backend
```

The backend follows a modular architecture:

* Controllers
* Routes
* Middleware
* Models

This structure enables scalability and maintainability.

---

## How To Run Locally

### Backend Setup

```bash
cd server
npm install
npm run dev
```

Create a `.env` file inside the server folder:

```
PORT=8000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

---

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

Backend runs at:

```
http://localhost:8000
```

---

## API Documentation

A Postman collection is included in this repository covering:

* Register
* Login
* Profile
* Create Task
* Get Tasks
* Update Task
* Delete Task

---

## Production Scaling Strategy

If this application were deployed to production, the following improvements would be implemented:

### Authentication & Security

* Store JWT in httpOnly cookies instead of localStorage
* Implement refresh token rotation
* Add rate limiting using express-rate-limit
* Use Helmet.js for secure HTTP headers
* Add input sanitization to prevent injection attacks

### Backend Scalability

* Introduce centralized error handling middleware
* Implement pagination for task listing
* Add database indexing for optimized queries
* Use Redis caching for frequent requests
* Further modularize services for large-scale growth

### Infrastructure

* Containerize using Docker
* Deploy backend on Render or AWS
* Deploy frontend on Vercel
* Implement CI/CD pipeline using GitHub Actions
* Maintain environment-based configuration for staging and production

### Monitoring

* Add structured logging using Winston
* Integrate monitoring tools such as Sentry
* Implement health-check endpoints

---

## Assignment Goals Covered

* Responsive UI
* Frontend–Backend integration
* Secure authentication
* Scalable project structure
* Clean and modular codebase
* Production-oriented architecture considerations

---

## Author

Aditi Nim
[nimaditi7@gmail.com](mailto:nimaditi7@gmail.com)
