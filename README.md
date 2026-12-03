
# 🔄 BorrowItems

BorrowItems is a full-stack web application designed to make borrowing and lending easier. It provides a platform where users can connect, share items, and manage borrowing activities.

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
BorrowItems/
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
cd BorrowItems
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
GOOGLE_CLIENT_ID=your_google_oauth_web_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_web_client_secret
```

### 4. Run Backend

```bash
npm run dev
```

### 5. Frontend Setup

Create `Frontend/.env` from `Frontend/.env.example` and set `VITE_GOOGLE_CLIENT_ID` to the same OAuth web client ID as the backend's `GOOGLE_CLIENT_ID`. Set `GOOGLE_CLIENT_SECRET` to the active secret for that exact client in Google Cloud Console. Authorize `http://localhost:5173` as a JavaScript origin, then restart both servers after changing the environment files.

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
