# 👕 Digital Wardrobe Assistant

A full-stack web application that helps users digitally manage their clothing items and get smart outfit suggestions based on season and occasion.

---

## 🚀 Features

### 🔐 Authentication
- User registration & login
- JWT-based authentication
- Protected routes

### 👕 Wardrobe Management
- Add clothing items (name, type, color, season, occasion)
- View all wardrobe items
- Delete items
- User-specific data (each user sees only their own clothes)

### 🧠 Smart Logic
- Filter clothes by season & occasion
- Outfit suggestion:
  - 1 Top
  - 1 Bottom
  - 1 Shoes
- Dashboard statistics

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication

---

## 📂 Project Structure

Digital-Wardrobe-Assistant/
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── server.js
│
└── frontend/
├── pages/
├── components/
├── services/
├── context/
└── App.jsx


---

## ▶️ How to Run the Project

### Backend
```bash
cd backend
npm install
npm run dev

cd frontend
npm install
npm run dev


PI Endpoints
Auth

POST /api/auth/register

POST /api/auth/login

Wardrobe

GET /api/wardrobe

POST /api/wardrobe

DELETE /api/wardrobe/:id

GET /api/wardrobe/filter

GET /api/wardrobe/suggest

GET /api/wardrobe/dashboard




---