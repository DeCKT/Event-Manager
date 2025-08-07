# Event RSVP Management App

A Next.js application for creating events and managing RSVPs.

## Features

- 🔐 User authentication (sign up/sign in)
- 📅 Event creation with date, time, location, and description
- 📧 Email invitations to guests
- ✅ Simple Yes/No RSVP responses
- 📊 Event management dashboard (see who's coming, not coming, and pending)
- 📱 Responsive design

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Email**: Nodemailer

## Getting Started

1. Install dependencies:
```bash
npm install
Set up the database:
bash
npx prisma generate
npx prisma db push
Configure environment variables:

Copy .env.local and update with your values
Set up email credentials for sending invitations
Run the development server:

bash
npm run dev
Open http://localhost:3000
Project Structure
/src/app - Next.js app router pages and API routes
/src/components - Reusable React components
/src/lib - Utility functions and configurations
/prisma - Database schema and migrations
Environment Variables
Update .env.local with:

DATABASE_URL - Database connection string
NEXTAUTH_SECRET - Secret for NextAuth.js
Email server configuration for sending invitations
Deployment
This app can be deployed on Vercel, Netlify, or any platform that supports Next.js.

For production:

Use a production database (PostgreSQL recommended)
Set secure environment variables
Configure a proper email service
