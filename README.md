# Travel / Tour Booking Website (MERN)

Simple complete MERN project based on your framework PDF sections:
- Home Page (Landing)
- Destinations Page
- Tours / Packages Page
- Blog / Travel Guide Page
- Contact / Booking Page

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose

## Project Structure
- `client/` React frontend
- `server/` Express API and MongoDB models

## Setup
1. Create environment file for server:
   - Copy `server/.env.example` to `server/.env`
2. Create environment file for client:
   - Copy `client/.env.example` to `client/.env`
3. Make sure MongoDB is running locally on:
   - `mongodb://127.0.0.1:27017/travel_booking_db`

## Install
```bash
npm install
npm install --prefix server
npm install --prefix client
```

## Seed Tour Data
```bash
npm run seed
```

## Run App (Backend + Frontend)
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health check: http://localhost:5000/api/health

## API Endpoints
- `GET /api/tours` -> all tours
- `GET /api/tours/featured` -> featured tours
- `POST /api/bookings` -> submit booking
- `GET /api/bookings` -> list bookings

## Notes
- Frontend build already verified successfully using `npm run build --prefix client`.
- Booking form submits data to MongoDB through Express API.
