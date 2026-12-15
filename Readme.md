# 🏡 HomelyHub

**HomelyHub** is a full-stack vacation rental and trip-planning platform where users can discover properties, view detailed listings, create accommodation listings, plan AI-powered trips, and make bookings.

## 🌐 Live Website

**Deployed application:** [https://wsa-internship-homelyhub.netlify.app/](https://wsa-internship-homelyhub.netlify.app/)

[![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=white)](https://react.dev/) [![Backend](https://img.shields.io/badge/Backend-Express-000000?logo=express&logoColor=white)](https://expressjs.com/) [![Database](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/) [![Deployment](https://img.shields.io/badge/Hosted_on-Netlify-00C7B7?logo=netlify&logoColor=white)](https://www.netlify.com/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Overview](#-api-overview)
- [AI Features](#-ai-features)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 🚀 Overview

HomelyHub is designed to combine accommodation discovery and trip planning in one application. Users can browse stays, filter results, inspect property details on a map, manage their profile, reserve available properties, and create a personalized itinerary using Groq AI.

The project follows a client-server architecture:

- **React/Vite frontend** provides an interactive, responsive interface.
- **Redux Toolkit** manages application state such as users, properties, bookings, and payments.
- **Node.js/Express backend** provides REST APIs for authentication, listings, bookings, and AI tools.
- **MongoDB/Mongoose** stores users, properties, and booking records.
- **External services** provide AI responses, image storage, maps, and transactional emails.

---

## ✨ Key Features

### Property Discovery
- Browse available properties
- Filter listings by location and guest capacity
- View listing images and amenities
- Inspect property locations using an interactive map
- Check unavailable booking dates

### User Accounts
- Registration and login
- JWT-based protected routes
- View and update profile information
- Change password
- Forgot-password and reset-password workflows

### Host and Accommodation Management
- Add accommodation information and address
- Select amenities
- Upload property images through ImageKit
- View accommodations created by the logged-in host
- Generate AI-assisted property descriptions

### Booking and Payments
- Select check-in and check-out dates
- Calculate stay duration and total price
- Create an order before checkout
- Confirm or cancel the payment flow
- Store confirmed bookings and blocked property dates
- View current and previous bookings

### AI Trip Planner
- Enter a destination, budget, number of days, and traveler count
- Choose travel interests
- Generate a day-by-day itinerary using Groq AI
- Match relevant properties to the trip plan

---

## 🛠 Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router, Redux Toolkit |
| Styling | CSS, Ant Design, custom responsive styles |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, cookies, bcrypt |
| AI | Groq SDK |
| Media Storage | ImageKit |
| Maps | Leaflet and React Leaflet |
| Forms and UX | React Hot Toast, Ant Design |
| HTTP | Axios |
| Email | Nodemailer, Mailgen |
| Deployment | Netlify frontend; hosted Node.js backend and MongoDB cloud database |

---

## 🏗 System Architecture

```mermaid
flowchart LR
    Browser[React Browser App] -->|HTTPS / REST API| Netlify[Netlify Frontend Hosting]
    Netlify -->|Axios requests| Express[Express REST API]

    Express --> Auth[Authentication and Authorization]
    Express --> Properties[Property and Listing Services]
    Express --> Bookings[Booking and Payment Services]
    Express --> AI[AI Trip and Description Services]

    Auth --> Mongo[(MongoDB Database)]
    Properties --> Mongo
    Bookings --> Mongo

    Properties --> ImageKit[(ImageKit Media Storage)]
    AI --> Groq[(Groq AI API)]
    Auth --> Mail[(SMTP Email Service)]

    subgraph Frontend[Frontend - React and Redux]
        Browser
    end

    subgraph Backend[Backend - Node and Express]
        Express
    end
```

### Request Flow

1. The React application sends public or authenticated requests to the Express API.
2. Redux Toolkit stores data and loading/error states for users, properties, bookings, and payments.
3. Express routes pass requests to controllers.
4. JWT middleware protects account, property-management, and booking actions.
5. Mongoose performs CRUD operations in MongoDB.
6. ImageKit stores accommodation photos and supplies media URLs.
7. Groq generates trip plans and property descriptions.
8. Nodemailer/Mailgen sends password-reset emails.

---

## 📂 Project Structure

```text
HomelyHub/
├── Frontend/
│   ├── public/
│   └── src/
│       ├── ai/
│       ├── components/
│       │   ├── accomodation/
│       │   ├── aiTripPlanner/
│       │   ├── home/
│       │   ├── myBookings/
│       │   ├── payment/
│       │   ├── propertyListing/
│       │   └── user/
│       ├── store/
│       │   ├── Accomodation/
│       │   ├── Booking/
│       │   ├── Payment/
│       │   ├── Property/
│       │   ├── PropertyDetails/
│       │   └── User/
│       └── utils/
├── backend/
│   └── src/
│       ├── ai/
│       ├── controllers/
│       ├── Models/
│       ├── routes/
│       └── utils/
└── Readme.md
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB Atlas or a local MongoDB instance
- Groq API key for AI features
- ImageKit account for image uploads
- SMTP credentials for password-reset emails

### 1. Clone the repository

```bash
git clone https://github.com/CodeByChetana/WSA-Internship-Project.git
cd WSA-Internship-Project
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../Frontend
npm install
```

### 4. Configure environment variables

Create a `.env` file in `backend/` using the variables described below.

### 5. Start the backend

```bash
cd backend
npm run dev
```

The default server port is `8080` unless `PORT` is configured.

### 6. Start the frontend

Open a second terminal:

```bash
cd Frontend
npm run dev
```

Vite will print the available local URL, commonly `http://localhost:5173`.

---

## 🔐 Environment Variables

Create `backend/.env` and add:

```env
PORT=8080
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
ORIGIN_ACCESS_URL=http://localhost:5173

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
JWT_COOKIE_EXPIRES_IN=7

GROQ_API_KEY=your_groq_api_key

IMAGEKIT_PUBLICKEY=your_imagekit_public_key
IMAGEKIT_PRIVATEKEY=your_imagekit_private_key
IMAGEKIT_URLENDPOINT=your_imagekit_url_endpoint

MAILTRAP_SMTP_HOST=your_smtp_host
MAILTRAP_SMTP_USER=your_smtp_username
MAILTRAP_SMTP_PASS=your_smtp_password
```

For production, set `ORIGIN_ACCESS_URL` to the deployed frontend URL and `NODE_ENV=production`.

> Never commit real secrets or a populated `.env` file to GitHub.

The frontend can use the Vite proxy to forward `/api` requests to `http://localhost:8080`.

---

## 🔌 API Overview

Base prefix: `/api/v1/rent`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/user/signup` | Register a user |
| `POST` | `/user/login` | Log in a user |
| `GET` | `/user/logout` | Log out the current user |
| `GET` | `/user/me` | Get the authenticated user |
| `PATCH` | `/user/updateMe` | Update profile details |
| `PATCH` | `/user/updateMyPassword` | Change password |
| `POST` | `/user/forgotPassword` | Request a password-reset email |
| `PATCH` | `/user/resetPassword/:token` | Reset a password |
| `POST` | `/user/generateDescription` | Generate an AI property description |
| `POST` | `/user/newAccommodation` | Add a new accommodation |
| `GET` | `/user/myAccommodation` | List the host's accommodations |
| `GET` | `/listing` | Get or filter properties |
| `GET` | `/listing/:id` | Get property details |
| `GET` | `/user/booking` | Get the user's bookings |
| `GET` | `/user/booking/:bookingId` | Get booking details |
| `POST` | `/user/booking/create-order` | Create a checkout order |
| `POST` | `/user/booking/verify-payment` | Confirm and save a booking |
| `POST` | `/trip` | Generate an AI itinerary and matching properties |

---

## 🤖 AI Features

HomelyHub uses the Groq SDK with `openai/gpt-oss-120b` for:

- **Property descriptions:** Generates natural descriptions from accommodation attributes without inventing amenities.
- **Trip planning:** Generates a JSON itinerary based on destination, budget, duration, traveler count, and interests.

The AI client is initialized lazily, so missing Groq configuration does not prevent unrelated backend routes from loading. AI requests require a valid `GROQ_API_KEY`.

> The current checkout implementation provides a demonstration payment flow and creates demo order/payment IDs. It should be replaced with a real payment provider and server-side verification before production use.

---

## 🌍 Deployment

### Live Application

The frontend is deployed on Netlify:

**https://wsa-internship-homelyhub.netlify.app/**

### Deployment Notes

- Configure the backend CORS origin as the deployed Netlify URL.
- Store production secrets in the backend hosting provider's environment settings.
- Allow the production backend to connect to MongoDB Atlas.
- Configure ImageKit and SMTP credentials for their corresponding features.
- Configure SPA redirect/fallback settings on Netlify for React Router routes.

---

## 🔮 Future Improvements

- Integrate a real payment gateway with server-side signature verification
- Add real-time availability checking and conflict prevention
- Add user reviews and property ratings
- Add advanced search, sorting, and pagination
- Add a dedicated host analytics dashboard
- Add automated tests for controllers and frontend workflows
- Improve image optimization and upload validation
- Add Docker support and CI/CD automation

---

## 👩‍💻 Author

**Chetana Koppisetti**

Internship project developed as part of learning full-stack MERN development.

- GitHub: [CodeByChetana](https://github.com/CodeByChetana)
- Live project: [HomelyHub](https://wsa-internship-homelyhub.netlify.app/)

---

## ⭐ Support

If you find this project useful, consider giving the repository a star.