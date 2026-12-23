# Simple To-Do List Application

A basic full-stack To-Do List application built for the course assignment. It includes JWT authentication using an HttpOnly cookie and task CRUD operations.

## Technologies
- Frontend: React, JSX, CSS, React Router, Axios
- Backend: Node.js, Express, MongoDB, Mongoose
- Authentication: JWT stored in an HttpOnly cookie; passwords are hashed with bcryptjs

## Requirements
Install Node.js (version 18 or newer) and have a MongoDB database available (MongoDB Atlas or local MongoDB).

## 1. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set:
- `MONGODB_URI`: your MongoDB connection string
- `JWT_SECRET`: a long random secret string
- `FRONTEND_URL`: `http://localhost:5173` for local development
- `PORT`: `5000` (optional)

Start the backend:
```bash
npm run dev
```
The API runs at `http://localhost:5000`.

## 2. Configure the frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env`. Keep `VITE_API_URL=http://localhost:5000/api` for local development.

Start React:
```bash
npm run dev
```
Open `http://localhost:5173`.

## Database initialization
Create a MongoDB database named `todo_app` in MongoDB Atlas (or use it in your local connection string). Mongoose creates the `users` and `tasks` collections automatically when the first records are inserted. No manual collection creation is needed.

## API routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Register and set login cookie |
| POST | `/api/auth/login` | Log in and set login cookie |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/logout` | Clear login cookie |
| GET | `/api/tasks` | Get the current user's tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update task details |
| PATCH | `/api/tasks/:id` | Update task fields, including completion |
| DELETE | `/api/tasks/:id` | Delete a task |

All task routes require a valid login cookie. Users can only view or change tasks that belong to their account.

## Postman testing
1. Start the backend and send `POST http://localhost:5000/api/auth/signup` with JSON:
   `{"name":"Test User","email":"test@example.com","password":"secret123"}`
2. Postman should save the `token` cookie for `localhost`. If it does not, open Postman's Cookies manager and check the cookie for `localhost`.
3. Send `POST /api/auth/login` with `{"email":"test@example.com","password":"secret123"}` if you need to log in again.
4. Send `GET http://localhost:5000/api/tasks` with the saved cookie.
5. Create a task with `POST /api/tasks` and JSON:
   `{"title":"Finish assignment","description":"Test task CRUD","dueDate":"2026-12-25"}`
6. Test `PUT` or `PATCH` using the task `_id`, then test `DELETE`.
7. Test `GET /api/tasks` without a cookie; it should return `401 Unauthorized`.

## Important notes
- Never commit `.env` files or real database credentials to GitHub.
- The JWT cookie is HttpOnly, so frontend JavaScript cannot read it. Axios uses `withCredentials: true` to send it.
- For production deployment, use HTTPS and set the frontend/backend cookie and CORS settings for the deployed domains. If the frontend and backend are on different sites, review `SameSite=None; Secure` and CSRF protection.
