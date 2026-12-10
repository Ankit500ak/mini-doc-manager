# Mini Document Management System

Simple app to upload, search, view and delete documents.
Made with React, Node.js (Express) and MongoDB.

## Features
- Register / login (JWT)
- Upload document with title, description and file
- Only pdf, doc, docx, txt, jpg, png files, max 5 MB
- Search documents by title or description
- Pagination (5 per page)
- Delete document (file also deleted from server)
- Every user can see only his own documents

## How to run

You need Node.js and MongoDB installed.

Backend:
```
cd server
cp .env.example .env
npm install
npm start
```

Frontend (new terminal):
```
cd client
npm install
npm run dev
```

Open http://localhost:5173

## API
- POST /api/auth/register - register
- POST /api/auth/login - login
- POST /api/documents - upload (login needed)
- GET /api/documents?search=&page=&limit= - list with search and pagination
- DELETE /api/documents/:id - delete
