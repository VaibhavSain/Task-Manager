# 📋 Task Manager Backend

A secure and scalable **Task Manager Backend API** built with **Node.js**, **Express.js**, and **MongoDB**. This project provides user authentication using **JWT**, password encryption with **bcrypt**, and complete CRUD functionality for managing tasks.

---

## 🚀 Features

* 🔐 User Registration
* 🔑 User Login Authentication
* 🛡️ JWT-Based Authorization
* 🔒 Password Hashing with bcrypt
* ✅ Create Tasks
* 📄 Read Tasks
* ✏️ Update Tasks
* ❌ Delete Tasks
* 🚧 Protected Routes
* ⚡ RESTful API Design
* 🌍 MongoDB Database Integration
* 📂 Environment Variable Support
* 📝 Error Handling

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcrypt
* dotenv
* CORS
* Nodemon

---

## 📁 Project Structure

```
Task-Manager/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/VaibhavSain/Task-Manager.git
```

### 2. Navigate to the Project Folder

```bash
cd Task-Manager
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create a `.env` File

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

### 5. Start the Server

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register User |
| POST   | `/api/auth/login`    | Login User    |

### Tasks

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| GET    | `/api/tasks`     | Get All Tasks |
| POST   | `/api/tasks`     | Create Task   |
| PUT    | `/api/tasks/:id` | Update Task   |
| DELETE | `/api/tasks/:id` | Delete Task   |

> **Note:** Task routes require a valid JWT token in the `Authorization` header.

---

## 🔐 Authentication

Include the JWT token in every protected request.

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🧪 Testing the API

You can test the API using:

* Postman
* Thunder Client
* Insomnia

---

## 📸 Future Improvements

* Email Verification
* Forgot Password
* Refresh Tokens
* Task Categories
* Task Priority
* Due Dates
* Search & Filtering
* Pagination
* File Attachments
* Docker Support
* Unit Testing
* API Documentation using Swagger

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

---

## 👨‍💻 Author

**Vaibhav Sain**

GitHub: https://github.com/VaibhavSain

Project Repository:

https://github.com/VaibhavSain/Task-Manager

---

## 📄 License

This project is licensed under the MIT License.
