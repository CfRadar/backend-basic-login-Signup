# Basic Login & Signup Backend (Node.js + Express + MongoDB + JWT)

A simple, beginner-friendly Node.js and Express backend with MongoDB, password hashing (`bcryptjs`), a single JWT authentication middleware, and a plain HTML frontend for signup, login, and persistent login using `localStorage`.

> **Open to Contributors!** This repository is open to contributions of all kinds—bug fixes, documentation improvements, learning examples, and new beginner-friendly features. Feel free to open an issue or submit a pull request.

## Project Structure

```text
.
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   └── authController.js   # Signup, login, /me, and account deletion handlers
├── middleware/
│   └── auth.js             # JWT verification middleware
├── models/
│   └── User.js             # Mongoose User schema
├── routes/
│   └── authRoutes.js       # Auth route definitions
├── index.html              # Single-file frontend (Signup, Login, Persistent Login)
├── index.js                # Express app entry point
├── .env.example            # Example environment variables
└── package.json
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/CfRadar/backend-basic-login-Signup.git
   cd backend-basic-login-Signup
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and update the values if needed:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/backend
   JWT_SECRET=change_this_secret
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open the app**
   Visit `http://localhost:3000` in your browser to use the signup and login page (`index.html`).

## API Endpoints

| Method | Endpoint  | Auth Required | Description |
| ------ | --------- | ------------- | ----------- |
| `POST` | `/signup` | No            | Create a new account (`username`, `password`) and return a JWT |
| `POST` | `/login`  | No            | Log in with `username` and `password` and return a JWT |
| `GET`  | `/me`     | Yes (Bearer)  | Verify the JWT and return the logged-in user |
| `DELETE` | `/me` | Yes (Bearer) | Delete the currently logged-in user's account |
| `GET`  | `/health` | No            | Check server status and MongoDB connection state |

## Contributing

This project is **open to contributors**! Whether you are a beginner making your first open-source contribution or an experienced developer, you are welcome here.

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Keep the code simple and easy to read for teaching/learning purposes.
4. Commit your changes (`git commit -m "Add your change"`).
5. Push to your branch (`git push origin feature/your-feature`).
6. Open a Pull Request.
