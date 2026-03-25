# Netflix Clone 🎬

A fully interactive, premium Netflix Clone built using the MERN stack (MongoDB, Express, React, Node.js) with Tailwind CSS.

## Features
- **Dark-themed UX/UI**: Pixel-perfect replication of Netflix's modern dark theme.
- **Authentication**: JWT-based login and registration system.
- **Home Dashboard**: Auto-changing featured Movie/Series Hero Banner and smooth horizontal scrolling movie rows.
- **Hover Preview**: Micro-animations and auto-playing trailer previews on movie card hover.
- **My List**: Add or remove movies/shows to personal watchlist.
- **Search**: Debounced real-time movie search.
- **Video Player**: Full-screen embedded dynamic trailer/movie playback.
- **Responsive Design**: Works perfectly across mobile, tablet, and desktop views.

## Tech Stack
- Frontend: React (Vite), Tailwind CSS, React Router, Axios, Lucide-react
- Backend: Node.js, Express, Mongoose, JWT, BcryptJS
- Database: MongoDB

---

## Setup & Running Locally

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### 1. Database Setup
Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017`).
We provided a seed script to initially populate the database with categories and movies.

```bash
cd backend
npm run seed  # (You must add this to package.json scripts or run: node seed.js)
```
Or simply run: `node backend/seed.js`

### 2. Backend Setup
1. Inside the `backend` directory, install dependencies:
```bash
cd backend
npm install
```
2. Start the backend server:
```bash
npm start   # (or node server.js/nodemon server.js)
```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
npm install
```
2. Start the Vite development server:
```bash
npm run dev
```

### Deployment (Optional)
- **Frontend (Vercel/Netlify)**: Connect your repository to Vercel/Netlify. Set the build command to `npm run build` and output directory to `dist`.
- **Backend (Render/Heroku)**: Host the Node app. Remember to update the MongoDB URI in `.env` to a cloud database (like MongoDB Atlas) and the `baseURL` in the frontend `services/api.js` to your deployed backend URL.
