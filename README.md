# Angular Portfolio — MongoDB + Express Backend

Portfolio website for **Z Mohammed Khaleelulla — Senior Frontend Developer**.

## Stack
- Angular 18 + TypeScript + standalone components + SCSS
- Node.js + Express.js + Mongoose
- MongoDB
- Responsive UI with dark/light mode
- Portfolio content loaded at runtime from MongoDB through REST API

## Run backend
1. Install MongoDB locally or use MongoDB Atlas.
2. `cd backend`
3. `npm install`
4. Copy `.env.example` to `.env` and set `MONGODB_URI`.
5. `npm run seed`
6. `npm run dev`

API: `http://localhost:5000/api/portfolio`

## Run frontend
In another terminal:
1. `cd frontend`
2. `npm install`
3. `npm start`

Open `http://localhost:4200`.

## API
- GET `/api/health`
- GET `/api/portfolio`
- GET `/api/portfolio/profile`
- GET `/api/portfolio/skills`
- GET `/api/portfolio/experience`
- GET `/api/portfolio/highlights`
- GET `/api/portfolio/education`
- GET `/api/portfolio/recognition`
- PUT `/api/portfolio`
- POST `/api/portfolio/seed`

The frontend loads each portfolio section from its own endpoint in parallel.

The UI includes About, Skills, Experience, Highlights, Education, Recognition, contact CTA, responsive navigation, and persistent dark/light mode.

Resume-derived metrics and claims are kept as supplied, including the 30% initial load-time improvement and `main.js` reduction from 1.8 MB to 500 KB.
