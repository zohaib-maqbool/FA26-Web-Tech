require("dotenv").config();

const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

if (!process.env.SESSION_SECRET) {
    console.error("SESSION_SECRET is missing. Add it to your .env file.");
    process.exit(1);
}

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

app.use(flash());
app.use(require("./middleware/flashLocals"));

app.use("/cart", require("./routes/cartRoutes"));
app.use("/", require("./routes/pageRoutes"));

app.use(function (req, res) {
    res.status(404).render("not-found");
});

app.use(function (error, req, res, next) {
    console.error("Application error:", error);
    res.status(500).render("server-error");
});

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, function () {
            console.log(`Savy Thrift is running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Could not start the server:", error.message);
        process.exit(1);
    }
}

startServer();
