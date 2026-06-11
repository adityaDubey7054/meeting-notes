# MeetAI — AI Meeting Notes SaaS

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Coming%20Soon-black?style=for-the-badge)](https://your-live-demo-url.com)

MeetAI is a MERN stack SaaS app that turns raw meeting transcripts into structured AI notes. Users can register, log in, paste a transcript, and get an AI-generated summary, action items, decisions, tags, and a follow-up email powered by Google Gemini.

## Features

- User registration and login with JWT authentication
- Secure password hashing with bcryptjs
- Paste meeting transcripts and analyze them with Gemini
- AI-generated meeting title, summary, action items, decisions, tags, and follow-up email
- Dashboard with meeting stats and recent meetings
- Meeting history with search and delete actions
- Meeting detail page with copy buttons and original transcript toggle
- Responsive SaaS-style UI built with Tailwind CSS

## Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

## Screenshots

Add screenshots here:

- Login page
- Dashboard
- New meeting analysis
- Meeting detail page
- History page

## Local Setup

Clone the repository:

```bash
git clone https://github.com/your-username/meetai.git
cd meetai
```

Install backend dependencies:

```bash
cd server
npm install
```

Create `server/.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/meeting-notes-saas?retryWrites=true&w=majority
JWT_SECRET=your_long_random_jwt_secret
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-1.5-flash
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Install frontend dependencies in a second terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the app:

```txt
http://localhost:5173
```

## Deployment

### Backend: Render

Render can use the included `render.yaml` file.

Backend settings:

```txt
Root Directory: server
Build Command: npm install
Start Command: npm start
```

Environment variables:

```env
NODE_ENV=production
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_long_random_jwt_secret
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-1.5-flash
CLIENT_URL=https://your-vercel-frontend-url.vercel.app
```

Render automatically provides `PORT` for web services. The server already uses `process.env.PORT`, so you do not need to hardcode it.

### Frontend: Vercel

Frontend settings:

```txt
Framework Preset: Vite
Root Directory: client
Build Command: npm run build
Output Directory: dist
```

Environment variable:

```env
VITE_API_URL=https://your-render-backend-url.onrender.com
```

The included `client/vercel.json` handles client-side routing by rewriting all routes to `index.html`.

## Demo Login Credentials

```txt
Email: demo@example.com
Password: demo123456
```

Replace these with real demo credentials after creating a demo user.

## Author

Built by Aditya Dubey.
