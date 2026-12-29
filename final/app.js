require("dotenv").config();

const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");

const connectDB = require("./config/db");
const requestLogger = require("./middleware/requestLogger");
const flashLocals = require("./middleware/flashLocals");

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.SESSION_SECRET) {
    console.error("SESSION_SECRET is missing from .env");
    process.exit(1);
}

// Set EJS as the view engine.
app.set("view engine", "ejs");

// Parse form data.
app.use(express.urlencoded({ extended: true }));

// Log every request, including requests for static files.
app.use(requestLogger);

// Serve CSS, images and other public files.
app.use(express.static("public"));

// Configure sessions.
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 1000
    }
}));

// Enable flash messages.
app.use(flash());

// Make cart count and flash messages available to all views.
app.use(flashLocals);

// Application routes.
app.use("/cart", require("./routes/cartRoutes"));
app.use("/", require("./routes/pageRoutes"));

// Handle unknown routes.
app.use((req, res) => {
    res.status(404).render("not-found");
});

// Handle server errors.
app.use((error, req, res, next) => {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).render("server-error");
});

// Connect to MongoDB before starting the server.
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.error("Failed to connect to MongoDB:", error.message);
        process.exit(1);
    });
