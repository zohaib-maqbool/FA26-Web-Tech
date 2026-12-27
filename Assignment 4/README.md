# Assignment 4 — Savy Thrift (MVC + EJS)

**Same reference site as Assignment 2.** This project uses Node.js, Express, EJS, MongoDB/Mongoose, bcrypt password hashing, JWT authentication, and an MVC folder structure.

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Run
1. Open a terminal in `Assignment 4/server`.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

Do not upload `.env` or `node_modules`.

## MVC structure
- `models/`: Product, User, and Order database models.
- `views/`: EJS pages and shared partials.
- `controllers/`: request handling and application logic.
- `routes/`: maps URLs to controller methods.
- `middleware/`: JWT authentication and request logging.
- `public/`: browser JavaScript and CSS.

## REST API
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders` (JWT protected; send `Authorization: Bearer <token>`)

Products are stored in MongoDB. Order totals are recalculated from database product prices on the server.
