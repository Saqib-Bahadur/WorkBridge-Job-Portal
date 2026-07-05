# 💼 WorkBridge - MERN Stack Job Portal

A full-stack job portal built using the **MERN Stack** that connects **Job Providers** with **Workers**. The platform offers secure authentication, role-based access control, job posting, job searching, and a responsive user interface.

---

## 🚀 Features

### 👨‍💼 Provider
- Secure registration and login
- Create and manage job postings
- View all posted jobs
- Delete existing jobs
- Filter posted jobs

### 👷 Worker
- Secure registration and login
- Browse available jobs
- Search jobs by keywords
- View complete job details
- Apply filters for easier job discovery

### 🔐 Authentication & Security
- JWT-based Authentication
- Password hashing using bcryptjs
- Protected routes
- Role-based authorization
- Secure API access

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios
- CSS / Tailwind CSS *(Update according to your project)*

### Backend
- Node.js
- Express.js
- JWT
- bcryptjs

### Database
- MongoDB
- Mongoose

---

## 📂 Project Structure

```
WorkBridge/
│
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   └── package.json
│
├── server/                 # Express Backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/WorkBridge.git

cd WorkBridge
```

---

## Install Dependencies

### Backend

```bash
cd server
npm install
```

### Frontend

```bash
cd client
npm install
```

---

## Environment Variables

Create a `.env` file inside the **server** directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## ▶️ Run the Project

### Start Backend

```bash
cd server
npm start
```

### Start Frontend

```bash
cd client
npm start
```

The application will be available at:

```
Frontend: http://localhost:3000

Backend: http://localhost:5000
```

---

## 🔗 REST API Overview

### Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`

### Provider
- POST `/api/jobs`
- DELETE `/api/jobs/:id`
- GET `/api/jobs/provider`

### Worker
- GET `/api/jobs`
- GET `/api/jobs/:id`
- GET `/api/jobs/search`

---

# 📸 Screenshots

## Home Page

<img width="1191" height="592" alt="home" src="https://github.com/user-attachments/assets/c12843ff-0ed9-4132-a06d-0b671f254ae3" />


---

## Login Page

<img width="834" height="625" alt="login" src="https://github.com/user-attachments/assets/51562e71-8732-4bd1-80c9-e716991821cd" />

---
## Provider Dashboard

<img width="1283" height="644" alt="provider dashboard" src="https://github.com/user-attachments/assets/0c9af51b-1c7d-4554-af42-eb8ae1e614f0" />

---

## Worker Dashboard

<img width="1281" height="640" alt="worker dashboard" src="https://github.com/user-attachments/assets/083fd6f3-fe7a-406b-ae88-a885f7e568d4" />

---

## Job Applicants

<img width="1126" height="648" alt="worker applicants" src="https://github.com/user-attachments/assets/9d0bfcb1-0867-466c-83d1-5b126f2b66a0" />


---

## Job Applications

<img width="1288" height="635" alt="worker applied" src="https://github.com/user-attachments/assets/c76eae40-52a5-40fc-ab7c-1bff665b4412" />

---

## Job Posting

<img width="1321" height="643" alt="create job" src="https://github.com/user-attachments/assets/f7a3f1ee-eae9-4938-bcd4-f74ad90506a2" />

---

## 📈 Future Enhancements

- Job Application System
- Resume Upload
- Company Profiles
- Email Notifications
- Admin Dashboard
- Bookmark Jobs
- Dark Mode
- Pagination & Infinite Scroll

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push your branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 👨‍💻 Author

**Saqib Bahadur**

GitHub: https://github.com/Saqib-Bahadur

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

---
```
