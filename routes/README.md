# Student Management REST API

## Project Description

A REST API built using Node.js and Express.js to manage student records. It supports creating, retrieving, updating, and deleting students.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Enter the project folder:

   ```bash
   cd student-management-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The server runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| GET    | `/api/students`     | Get all students    |
| GET    | `/api/students/:id` | Get a student by ID |
| POST   | `/api/students`     | Add a new student   |
| PUT    | `/api/students/:id` | Update a student    |
| DELETE | `/api/students/:id` | Delete a student    |

## Sample Student Data

```json
{
  "name": "Dawit Bekele",
  "email": "dawit@gmail.com",
  "course": "Computer Science",
  "age": 22
}
```

## HTTP Status Codes

- 200 – Successful request
- 201 – Student created successfully
- 400 – Invalid or missing information
- 404 – Student not found

## Data Storage

This project uses a temporary in-memory JavaScript array. Student records reset when the server restarts.

## Author

CSEC-ASTU Bootcamp Student
