📚 E-Learning System

A backend application built with Node.js, MongoDB, and Mongoose to provide core functionalities of an online learning platform. The system includes user authentication, course management, email confirmation, and secure password recovery.

🚀 Features

User Authentication – Secure login and registration with JWT.

Input Validation – Implemented using Joi to ensure data integrity.

Email Confirmation – Users must verify their email to activate accounts.

Password Recovery – Secure Forgot Password workflow with reset tokens.

Course Management – APIs for creating, updating, and managing courses.

Scalable Architecture – RESTful APIs following clean design principles.


🛠️ Tech Stack

Backend: Node.js, Express.js

Database: MongoDB, Mongoose

Authentication: JWT


e-learning-system/
│── src/
│   ├── config/        # Configuration files (DB, JWT, etc.)
│   ├── controllers/   # Business logic
│   ├── models/        # Mongoose models
│   ├── routes/        # Express routes
│   ├── middlewares/   # Auth & validation middlewares
│   └── utils/         # Helper functions (email, tokens)
│
│── .env               # Environment variables
│── package.json
│── README.md


Validation: Joi

Email Service: Nodemailer (or other SMTP provider)
