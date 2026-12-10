# Mini Document Management System

React + Node.js (Express) + MongoDB app to upload, search and delete documents.

## How to run

You need Node.js and MongoDB installed.

Backend:
```
cd server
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
- POST /api/auth/register
- POST /api/auth/login
- POST /api/documents - upload (login needed)
- GET /api/documents?search=&page=&limit= - list with search and pagination
- DELETE /api/documents/:id
