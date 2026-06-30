# Notes App Backend

## Project Description
A RESTful API built using Node.js, Express.js, and MongoDB for managing notes.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Features
- Create Note
- Get Notes
- Update Note
- Delete Note

## API Endpoints

POST /api/v1/notes/create-note

GET /api/v1/notes/get-notes

PUT /api/v1/notes/update-note/:id

DELETE /api/v1/notes/delete-note/:id

## Installation

1. Install dependencies

npm install

2. Configure .env file

PORT=4005

MONGO_URI=your_mongodb_connection_string

3. Run project

npm run dev

## Testing

Tested successfully using Postman.

## Author

Srujan Tuppad