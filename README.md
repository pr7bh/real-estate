# Singh Estate 🏡

**Full-stack real estate marketplace where users can list, search and contact owners about properties for rent or sale.**

🔗 **Live:** https://singh-estate.vercel.app

## Features

- 🔐 Sign up / sign in with email or **Google** (Firebase), JWT auth in HTTP-only cookies and protected routes
- 🏠 Create, update and delete listings with multiple photos (uploaded to Firebase Storage)
- 🔎 Search and filter by keyword, rent or sale, offers, parking and furnished, with sorting
- 💸 Regular and discounted prices, bedrooms, bathrooms and other property details
- 👤 Profile page to update your account and manage your own listings
- ✉️ Contact a listing's owner directly from the listing page

## Tech stack

| Part | Tech |
|---|---|
| Frontend | React, Vite, Redux Toolkit + Redux Persist, React Router, Tailwind CSS, Swiper |
| Backend | Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs |
| Services | Firebase (Google sign-in, image storage) |

## API

| Area | Routes |
|---|---|
| Auth | `POST /api/auth/signup`, `POST /api/auth/signin`, `POST /api/auth/google`, `GET /api/auth/signout` |
| Listings | `POST /api/listing/create`, `GET /api/listing/get`, `GET /api/listing/get/:id`, `POST /api/listing/update/:id`, `DELETE /api/listing/delete/:id` |
| Users | `GET /api/user/:id`, `POST /api/user/update/:id`, `DELETE /api/user/delete/:id`, `GET /api/user/listings/:id` |

## Project structure

```
api/      # Express server: controllers, models (User, Listing), routes, utils
client/   # React app: pages, components, Redux store
```

## Getting started

```bash
git clone https://github.com/pr7bh/real-estate.git
cd real-estate
npm install && npm install --prefix client
npm run dev                  # API with nodemon
npm run dev --prefix client  # React app
```

Create a `.env` in the root with `MONGO` (MongoDB connection string), `JWT_SECRET` and `PORT`, and `client/.env` with `VITE_FIREBASE_API_KEY`.

---

Built by [Prabhjot Singh](https://www.linkedin.com/in/pr7bh/) · [Portfolio](https://prabhjotsinghrainu.vercel.app/)
