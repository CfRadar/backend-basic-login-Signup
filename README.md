# WebOS Starter (Node.js + Express + MongoDB + Vite React TS)

A beginner-friendly full-stack repository starting with authentication (Node.js, Express, MongoDB, JWT) and a Vite + React + TypeScript frontend. Over time, this project will evolve step-by-step into a full **WebOS** (desktop shell, window manager, virtual file system, built-in apps, and user workspaces).

> **Open to Contributors!** This repository is open to contributions of all kinds—frontend UI, backend APIs, bug fixes, docs, and tests. Check the Issues tab for tasks labeled by difficulty (`easy`, `medium`, `hard`) and area (`frontend`, `backend`).

## Project Structure

```text
.
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
<<<<<<< HEAD
├── controllers/
│   ├── authController.js     # Signup, login, /me, and account deletion handlers
│   └── healthController.js   # /health handler
>>>>>>> upstream/main
├── middleware/
│   ├── auth.js               # JWT verification middleware
│   ├── errorsHandler.js      # Centralized error handler
│   └── rateLimiter.js        # Rate limiting for auth routes
├── models/
│   └── User.js               # Mongoose User schema
├── routes/
│   ├── authRoutes.js         # Auth route definitions
│   └── healthRoutes.js       # Health route definitions
├── frontend/                 # Vite + React + TypeScript app
│   ├── src/
│   │   ├── api/auth.ts       # Backend API helpers
│   │   ├── types/auth.ts     # Shared TypeScript interfaces
│   │   ├── App.tsx           # Entry UI (auth + desktop placeholder)
│   │   ├── index.css         # Base styles
│   │   └── main.tsx          # React mount point
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── index.js                  # Express app entry point
├── .env.example              # Backend environment variables
└── package.json
```

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/CfRadar/backend-basic-login-Signup.git
cd backend-basic-login-Signup
```

### 2. Run the Backend
```bash
npm install
```
Copy `.env.example` to `.env` and update the values if needed:
```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/backend
JWT_SECRET=change_this_secret
```
Start the backend server:
```bash
npm start
```

### 3. Run the Frontend (Vite + React + TypeScript)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint  | Auth Required | Description |
| ------ | --------- | ------------- | ----------- |
| `POST` | `/signup` | No            | Create a new account (`username`, `password`) and return a JWT |
| `POST` | `/login`  | No            | Log in with `username` and `password` and return a JWT |
| `GET`  | `/me`     | Yes (Bearer)  | Verify the JWT and return the logged-in user |
| `DELETE` | `/me` | Yes (Bearer) | Delete the currently logged-in user's account |
| `GET`  | `/health` | No            | Check server status and MongoDB connection state |

## Contributing

This project is **open to contributors**! Whether you are a beginner making your first open-source contribution or an experienced developer helping build a WebOS, you are welcome here.

1. Fork the repository.
2. Analyse the repsitory.
3. Create a new branch (`git checkout -b feature/your-feature`).
4. Keep the code clean and easy to read.
5. Commit your changes (`git commit -m "Add your change"`).
6. Push to your branch (`git push origin feature/your-feature`).
7. Open a Pull Request.
