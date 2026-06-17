# Notes API Backend

A RESTful Notes Management Backend built with Node.js, Express.js, and MongoDB. The API provides secure user authentication and complete CRUD operations for managing personal notes.

## Features

* User Registration & Login
* Authentication System
* Create Notes
* Read Notes
* Update Notes
* Delete Notes
* MongoDB Database Integration
* Express.js REST API
* Environment Variable Configuration
* Modular Backend Architecture

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* dotenv

## Project Structure

```text
Notes_api_Backend/
│
├── config/
│   └── db.js
│
├── controllers/
│
├── middleware/
│
├── models/
│
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/iam2498/Notes_api_Backend.git
cd Notes_api_Backend
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run Server

```bash
npm start
```

or

```bash
nodemon server.js
```

Server runs at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

* POST `/auth/register`
* POST `/auth/login`

### Notes

* GET `/notes`
* GET `/notes/:id`
* POST `/notes`
* PUT `/notes/:id`
* DELETE `/notes/:id`

## Learning Outcomes

* REST API Development
* Express.js Routing
* MongoDB Integration
* Authentication & Authorization
* Backend Project Structure
* CRUD Operations
* Environment Configuration

## Future Improvements

* Role-Based Access Control
* Note Categories & Tags
* Search Functionality
* Pagination
* File Attachments
* Docker Deployment
* API Documentation

## Author

Digvijaysinh Rathod
