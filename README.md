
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

## Docker Deployment

Docker and the Docker Compose plugin are required. For Compose, keep backend secrets in `Backend/.env` (it is excluded from the Docker build context and should not be committed). Set at least `MONGO_URI`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` there.

Create a project-root `.env` containing the public Google OAuth client ID used by the frontend:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

From the project root, build and start both services:

```bash
docker compose build
docker compose up -d
docker compose ps
```

The frontend is served on port 80 and proxies API requests to the backend over the Compose network. To publish the built images to Docker Hub, log in and run:

```bash
docker compose push
```

On a deployment machine, provide the required `Backend/.env` and project-root `.env` values, then run `docker compose pull` followed by `docker compose up -d`. Configure Google OAuth with the deployed site's authorized JavaScript origin, and use HTTPS for public deployments.

## Render Backend Deployment

Create a Render Web Service with `Backend` as its root directory, `npm install --include=dev` as the build command, and `npm start` as the start command. Backend installation runs the TypeScript build before startup. Alternatively, use the repository root with `npm install` and `npm start`. Configure the backend environment variables in Render, including `MONGO_URI` and `JWT_SECRET`.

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
