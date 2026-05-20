# MediQueue Server

Backend API for the MediQueue tutor booking platform, built with Node.js, Express, and MongoDB.

## Features

- JWT-based authentication (email/password and Google social login)
- Full CRUD operations for tutor profiles
- Session booking with automatic slot management
- Search by name (`$regex`) and date filtering (`$gte`, `$lte`)
- Protected routes with middleware-based token verification

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Auth:** JSON Web Tokens (JWT)

## Environment Variables

Create a `.env` file in the server root:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Run Locally

```bash
npm install
npm run dev
```

## Live API

🔗 [Render Deployment URL]
