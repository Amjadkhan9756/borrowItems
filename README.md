
# 🔄 BorrowCircle

BorrowCircle is a full-stack web application designed to make borrowing and lending easier. It provides a platform where users can connect, share items, and manage borrowing activities.

## 🚀 Tech Stack

### Frontend
- React.js
- TypeScript
- CSS

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication

## ✨ Features

- User Registration and Login
- Secure JWT Authentication
- User Profile Management
- RESTful API Integration
- MongoDB Database Connectivity
- Item Listing and Management
- Borrowing and Lending Management
- Responsive User Interface

## 📁 Project Structure

```text
BorrowCircle/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd BorrowCircle
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 4. Run Backend

```bash
npm run dev
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔐 Security

- JWT-based authentication
- Environment variables for sensitive credentials
- Protected API endpoints

## 🔮 Future Improvements

- Advanced item search and filtering
- Borrowing request management
- Real-time notifications
- User reviews and ratings
- Improved user dashboard

## 🛠️ Development Tools

- Visual Studio Code
- Git & GitHub
- Postman
- MongoDB

## 👨‍💻 Author

**Amjad**

Full Stack Developer

---

⭐ If you like this project, don't forget to give it a star!
