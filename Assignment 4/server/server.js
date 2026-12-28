require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDatabase = require("./config/db");
const seedProducts = require("./seed/seedProducts");

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 || process.env.JWT_SECRET.includes("replace_this")) {
    throw new Error("Set JWT_SECRET to a private random value of at least 32 characters in server/.env.");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use(function (req, res, next) {
    const startTime = Date.now();

    res.on("finish", function () {
        const duration = Date.now() - startTime;
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`);
    });

    next();
});

app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

app.get("/api/health", function (req, res) {
    res.status(200).json({ message: "Savy Thrift API is running." });
});

app.use("/api", function (req, res) {
    res.status(404).json({ message: "API endpoint not found." });
});

app.use("/", require("./routes/pageRoutes"));

app.use(function (req, res) {
    res.status(404).send("<h1>404 - Page not found</h1><p><a href='/'>Return to Savy Thrift</a></p>");
});

app.use(function (error, req, res, next) {
    console.error(error);

    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({ message: "Request body contains invalid JSON." });
    }

    if (req.originalUrl.startsWith("/api/")) {
        return res.status(500).json({ message: "An unexpected server error occurred." });
    }

    return res.status(500).send("<h1>500 - Server error</h1><p>Please check the server terminal.</p>");
});

async function startServer() {
    await connectDatabase();
    await seedProducts();

    app.listen(PORT, function () {
        console.log(`Savy Thrift is running at http://localhost:${PORT}`);
    });
}

startServer().catch(function (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
});
