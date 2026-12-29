# Web Technologies Lab Final
## Savy Thrift — E-commerce Website

### Student Information

- **Name:** Zohaib Ahmad
- **Registration Number:** FA24-BCS-121
- **Course:** Web Technologies (CSC336)
- **University:** COMSATS University Islamabad, Lahore Campus
- **Instructor:** Muhammad Usman Akram

---

### 1. Personal Numbers

| Variable | Value | Description |
|---|---:|---|
| N | 21 | Last two digits of registration number |
| P | 9 | Number of products to seed |
| Q | 4 | Maximum quantity of one product in cart |
| T | Rs. 2,100 | Free shipping threshold |

### 2. Project Description

Savy Thrift is an e-commerce website developed using the original Assignment 2 design. It has been extended with an Express.js backend, MongoDB database, Mongoose models, EJS templates, session-based shopping cart and custom middleware.

The application allows users to browse products, view product details, add products to their shopping cart, update quantities, remove items and view shopping cart totals.

### 3. Technologies Used

- HTML5 and CSS3
- Bootstrap
- JavaScript
- Node.js
- Express.js
- EJS
- MongoDB
- Mongoose
- Express Session
- Connect Flash
- dotenv

### 4. Environment Variables

Create a `.env` file inside the `final/` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_private_session_secret
PORT=3000
```

The `.env` file contains private configuration and must not be uploaded to GitHub. The `.env.example` file contains placeholder values.

### 5. How to Run the Project

**Step 1: Install dependencies**

```bash
npm install
```

**Step 2: Configure environment variables**

Create `.env` using `.env.example` and provide a valid MongoDB connection string and session secret.

**Step 3: Seed the database**

```bash
npm run seed
```

This command removes existing products and inserts exactly 9 products into the database.

**Step 4: Start the application**

```bash
npm start
```

Open the application in your browser:

`http://localhost:3000`

### 6. Application Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Displays all products from MongoDB |
| GET | `/products/:id` | Displays details of an individual product |
| POST | `/cart/add/:id` | Adds a product to the shopping cart |
| GET | `/cart` | Displays cart items and order summary |
| POST | `/cart/update/:id` | Updates the quantity of a cart item |
| POST | `/cart/remove/:id` | Removes an individual item |
| POST | `/cart/clear` | Clears all items from the cart |
| GET | Undefined route | Displays the custom 404 page |

### 7. Features Implemented

- Express server with EJS templates.
- MongoDB connection using Mongoose.
- Product schema and repeatable seed script.
- Dynamic product listing and product detail pages.
- Session-based shopping cart.
- Quantity validation using the personal maximum quantity.
- Cart subtotal, shipping and grand total calculations.
- Free shipping when subtotal reaches Rs. 2,100.
- Update, remove and clear cart functionality.
- Handling of products deleted from the database.
- Custom flash-message and cart-count middleware.
- Custom request logger showing HTTP method, URL, status code and response time.
- Custom 404 and server error pages.
- Original Assignment 2 design and styling retained.

### 8. Files Created or Modified

**Root files**
- `app.js`
- `package.json`
- `package-lock.json`
- `.env.example`
- `.gitignore`
- `seed.js`

**Configuration and models**
- `config/db.js`
- `models/Product.js`

**Routes**
- `routes/pageRoutes.js`
- `routes/cartRoutes.js`

**Middleware**
- `middleware/flashLocals.js`
- `middleware/requestLogger.js`

**EJS views**
- `views/index.ejs`
- `views/product.ejs`
- `views/cart.ejs`
- `views/not-found.ejs`
- `views/server-error.ejs`
- `views/partials/header.ejs`
- `views/partials/footer.ejs`

**Public files**
- `public/css/style.css`
- `public/assets/` (website images and other original assets)

### 9. GitHub Repository

**Repository:** https://github.com/zohaib-maqbool/FA26-Web-Tech

All seven tasks were committed and pushed to the GitHub repository using meaningful commit messages.

### 10. AI Tools Used

- ChatGPT (GPT) — used for coding assistance, debugging, implementation guidance and project documentation.
- Claude — used for fixing bugs, capturing screenshots and preparing the submission PDF.

### 11. Conclusion

The Savy Thrift website was extended into a database-driven e-commerce application using Node.js, Express, MongoDB, Mongoose and EJS. The original website design was maintained while adding dynamic product pages, session-based cart functionality and custom middleware.
