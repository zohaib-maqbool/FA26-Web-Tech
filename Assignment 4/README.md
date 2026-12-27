# Assignment 4 - Savy Thrift: API, Database, and Login

**Reference website:** same reference site as Assignment 2.

This folder continues the Savy Thrift e-commerce website from Assignment 3. The original eight products, store name, colors, product categories, and responsive Bootstrap layout are retained. The important change is that the browser no longer loads `products.json`. It requests products from an Express REST API, and Express reads those products from MongoDB.

## Technology used

- **Frontend:** HTML5, CSS3, Bootstrap 5.3.3, and plain JavaScript.
- **Backend:** Node.js and Express.
- **Database:** MongoDB, accessed through Mongoose.
- **Password security:** bcryptjs hashes passwords before they are stored.
- **Authentication:** JSON Web Tokens (JWT).

## Folder structure

```text
assignment-4/
  frontend/
    index.html
    product.html
    cart.html
    login.html
    register.html
    style.css
    js/
      store.js
      auth.js
  server/
    config/db.js
    middleware/authMiddleware.js
    models/
      Product.js
      User.js
      Order.js
    routes/
      productRoutes.js
      authRoutes.js
      orderRoutes.js
    seed/seedProducts.js
    server.js
    package.json
    .env.example
    .gitignore
    README.md
  README.md
  VIVA_GUIDE.md
  Completion_Assignment4.pdf
```

## Run the project in VS Code

### 1. Start MongoDB

The default configuration uses a local MongoDB server and the database name `savy_thrift`.

```text
mongodb://127.0.0.1:27017/savy_thrift
```

Make sure MongoDB Community Server is installed and running. MongoDB Compass is a graphical viewer for MongoDB; opening Compass alone does not start the database server. You may also use a MongoDB Atlas connection string in the `.env` file.

### 2. Open the server folder in the VS Code terminal

```bash
cd assignment-4/server
```

### 3. Install the Node.js packages

```bash
npm install
```

This reads `package.json` and installs Express, Mongoose, bcryptjs, jsonwebtoken, and dotenv. The generated `node_modules/` folder is not part of the submission ZIP and should not be uploaded to GitHub.

### 4. Create the environment file

Copy `.env.example` and name the copy `.env`.

PowerShell:

```powershell
Copy-Item .env.example .env
```

Ubuntu, macOS, or Git Bash:

```bash
cp .env.example .env
```

Open `.env` and set a long private value for `JWT_SECRET`. Keep `.env` private; it is excluded by `.gitignore`.

### 5. Start the application

```bash
npm start
```

Open this address in your browser:

```text
http://localhost:3000
```

**Important:** Do not open the HTML files directly or use VS Code Live Server for this assignment. Express serves the frontend and API together, so the pages must be opened through `http://localhost:3000`.

The backend connects to MongoDB before it starts accepting requests. On the first start, it inserts the eight original Savy Thrift products if the products collection is empty. It does not insert them again when products already exist.

## REST API endpoints

| Method | Endpoint | Purpose | Expected success status |
|---|---|---|---|
| GET | `/api/health` | Check that the backend is running. | 200 |
| GET | `/api/products` | Get every product from MongoDB. | 200 |
| GET | `/api/products/:id` | Get one product by MongoDB ID or original numeric ID. | 200 |
| POST | `/api/auth/register` | Create a user account and return a login token. | 201 |
| POST | `/api/auth/login` | Check credentials and return a login token. | 200 |
| POST | `/api/orders` | Save an order for the currently logged-in user. | 201 |

The API also returns appropriate error statuses, including 400 for invalid input, 401 for missing or invalid authentication, 404 for missing products or API endpoints, 409 for an already registered email, and 500 for unexpected server/database errors.

## Test the API

### Test the public product endpoint

Open this URL in a browser:

```text
http://localhost:3000/api/products
```

The browser should show a JSON array containing the eight products. Open Developer Tools with `F12`, select **Network**, reload the page, and click the `products` request. The request should show **200 OK** and a JSON response. Capture this Network panel for the completion PDF.

### Test registration

Use Thunder Client or Postman:

- Method: `POST`
- URL: `http://localhost:3000/api/auth/register`
- Header: `Content-Type: application/json`
- Body type: JSON

```json
{
  "name": "Test Customer",
  "email": "test@example.com",
  "password": "samplePass123"
}
```

A new account should return **201 Created**, a token, and safe user details. The database stores `passwordHash`, not the original password.

### Test login

- Method: `POST`
- URL: `http://localhost:3000/api/auth/login`
- Header: `Content-Type: application/json`
- Body type: JSON

```json
{
  "email": "test@example.com",
  "password": "samplePass123"
}
```

A valid login should return **200 OK** and a JWT token.

### Test the protected order endpoint

- Method: `POST`
- URL: `http://localhost:3000/api/orders`
- Headers: `Content-Type: application/json` and `Authorization: Bearer YOUR_TOKEN`
- Body type: JSON

```json
{
  "items": [
    {
      "productId": "PASTE_A_PRODUCT_MONGODB_ID_HERE",
      "quantity": 1
    }
  ],
  "shippingAddress": {
    "name": "Test Customer",
    "email": "test@example.com",
    "phone": "03001234567",
    "address": "Kasur, Pakistan"
  }
}
```

Replace the sample product ID with the `_id` returned by `GET /api/products`. The backend calculates the price from MongoDB, creates the order, and links it to the user ID inside the verified JWT. Try the same request without the Authorization header; it should return **401 Unauthorized**.

## Database collections

- `products`: the eight Savy Thrift products. Each one has a MongoDB `_id` and an original `legacyId` from Assignment 3.
- `users`: registered users. The password is stored as a bcrypt hash in `passwordHash`.
- `orders`: order details, the authenticated user's ID, product references, quantity, delivery details, database prices, total, status, and timestamps.

## Important implementation notes

- `frontend/js/store.js` uses `fetch()` to read `/api/products` and `/api/products/:id`.
- Cart contents remain in browser `localStorage`, but only the product ID and quantity are saved. The backend gets trusted product names and prices from MongoDB when an order is placed.
- `frontend/js/auth.js` sends registration/login requests and saves the returned JWT for later protected requests.
- `server/middleware/authMiddleware.js` checks the bearer token before an order can be created.
- `server/server.js` contains a custom request-logging middleware that prints the HTTP method, URL, status code, and request time.
- The frontend and backend are served from the same Express origin, so no separate CORS configuration is needed for local use.
- This is an educational project. A production store would normally use HTTPS, secure HttpOnly cookies, stronger abuse protection, and additional validation.

## Before submission

1. Run the server with MongoDB connected.
2. Register an account, log in, add products to the cart, and place an order.
3. Capture a real browser Network-tab screenshot showing a successful `GET /api/products` request with **200 OK** (and optionally a successful `POST /api/orders` with **201 Created**).
4. Add your full name and roll number to the completion PDF.
5. Replace the clearly marked screenshot placeholder in the supplied PDF with your real screenshot, then save the final PDF inside this folder.
6. Upload the `assignment-4/` folder to your course repository yourself. This ZIP has not been pushed to GitHub.
