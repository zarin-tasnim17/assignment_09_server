
# MediQueue - Tutor Booking System (Server)

  

The robust backend API for the MediQueue tutor booking platform. Built with Node.js, Express, and MongoDB, this server handles secure authentication, user management, and conflict-free booking logic.


## ✨ Features

  

-  **Secure Authentication**: JWT-based authentication supporting both traditional email/password flows and Google social login verification.

-  **Tutor Management**: Full CRUD operations for tutor profiles, allowing users to create, update, and delete their own tutor listings.

-  **Booking Engine**: Intelligent session booking with automatic slot management to prevent overlaps and double-bookings.

-  **Advanced Queries**: Powerful database queries including search by name (using MongoDB `$regex`) and date-based filtering (`$gte`, `$lte`).

-  **Protected Routes**: Secure endpoints guarded by robust middleware for token verification and authorization.

-  **CORS Configured**: Secure cross-origin resource sharing configured for seamless frontend integration.

  

## 🛠️ Tech Stack

  

-  **Runtime:** Node.js

-  **Framework:** Express.js (v5)

-  **Database:** MongoDB Atlas

-  **ODM:** Mongoose

-  **Authentication:** JSON Web Tokens (JWT)

-  **Environment Management:** dotenv

-  **Middleware:** CORS, Express JSON parser

  

## 🚀 Getting Started

  

### Prerequisites

Make sure you have Node.js, npm, and a MongoDB instance (like MongoDB Atlas) ready.

  

### Installation

  

1. Clone the repository:

```bash

git clone <repository-url>

```

2. Navigate to the server directory:

```bash

cd server

```

3. Install dependencies:

```bash

npm install

```

4. Create a `.env` file in the `server` root directory:

```env

PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

```

5. Start the development server:

```bash

npm run dev

```

*The server will run on `http://localhost:5000` by default.*

  

## 📂 API Endpoints Overview

-  **`/api/auth`**: User registration, login, and token generation.

-  **`/api/tutors`**: Fetching, creating, updating, and deleting tutor profiles.

-  **`/api/bookings`**: Handling session bookings and retrieving user-specific booking history.
