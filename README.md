# Smart Study Planner 📚

A web-based study planning application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). It helps students organize their study sessions, set reminders, and track their daily learning progress.

## 🎯 Project Objective

The main objective of this project is to help students manage their study schedules effectively by creating study sessions, setting reminder times, and monitoring their learning progress.

## ✨ Features

- User Registration and Login
- Secure Authentication using JWT
- Password Encryption using bcrypt
- Add, View, Edit, and Delete Study Sessions
- Set Study Date and Reminder Time
- Mark Sessions as Completed or Pending
- View Today's Study Sessions
- Due Now and Overdue Session Status
- Track Daily Learning Progress
- Protected Dashboard for Logged-in Users

## 🛠️ Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## 📁 Project Structure

```text
Smart-Study-Planner/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── ...
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd Smart-Study-Planner
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the server folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Do not upload your `.env` file to GitHub.

## ▶️ Running the Application

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/sessions` | Get study sessions |
| POST | `/api/sessions` | Create a study session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

*Update these endpoints if your backend uses different routes.*

## 🔐 Security

- Passwords are hashed using bcrypt.
- JWT is used for user authentication.
- Protected routes prevent unauthorized access.
- Each user can access only their own study sessions.

## 🤖 Use of AI

AI tools were used during development for:
- Understanding and generating code.
- Identifying and debugging errors.
- Improving project documentation.

All generated code was reviewed and tested during development.

## 📸 Screenshots

Add screenshots of the following pages:

1. Registration Page
2. Login Page
3. Dashboard
4. Add Study Session
5. Study Session Management
6. Daily Progress

## 👩‍💻 Developed By

**Janani S**

Department of Electronics and Communication Engineering

**Project:** Smart Study Planner using MERN Stack
