# Hospital Management System (HMS)

A full-stack Hospital Management System built with **Next.js 14 (App Router)**, **MongoDB**, **Tailwind CSS**, and **JWT authentication**.

## Features

- Public website: Home, About, Doctors, Services, Contact
- Contact form with validation saved to MongoDB
- Admin panel with JWT auth (HTTP-only cookie, 7-day expiry)
- Manage contact messages, doctors, and services
- Responsive UI with reusable components

## Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy the example file and edit values:

   ```bash
   cp .env.local.example .env.local
   ```

   Required variables:

   - `MONGODB_URI` — MongoDB connection string
   - `JWT_SECRET` — Secret for signing JWT tokens

3. **Seed the database**

   ```bash
   npm run seed
   ```

   This creates:

   - Admin: `admin@hospital.com` / `Admin123!`
   - 3 sample doctors
   - 4 sample services

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## Admin Panel

- Login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- Dashboard: `/admin/dashboard`
- Messages: `/admin/messages`
- Doctors: `/admin/doctors`
- Services: `/admin/services`

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| POST | `/api/admin/login` | Admin login (sets cookie) |
| POST | `/api/admin/logout` | Admin logout |
| GET | `/api/admin/messages` | List messages (protected) |
| DELETE | `/api/admin/messages/[id]` | Delete message (protected) |
| GET | `/api/admin/stats` | Dashboard stats (protected) |
| GET | `/api/doctors` | List doctors |
| POST | `/api/doctors` | Add doctor (protected) |
| PUT/DELETE | `/api/doctors/[id]` | Update/delete doctor (protected) |
| GET | `/api/services` | List services |
| POST | `/api/services` | Add service (protected) |
| PUT/DELETE | `/api/services/[id]` | Update/delete service (protected) |

## Project Structure

```
app/
  (website)/          # Public pages
  (admin)/admin/        # Admin login + panel
  api/                # API routes
components/           # UI + admin components
lib/                  # db, auth, validators
models/               # Mongoose schemas
middleware.js         # Route protection
scripts/seed.mjs      # Database seeder
```

## Production

```bash
npm run build
npm start
```

Set `NODE_ENV=production` and use a strong `JWT_SECRET`. Ensure MongoDB is reachable from your deployment environment.

## License

ISC
