const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function createLoginToken(userId) {
    return jwt.sign({ userId: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
}

async function register(req, res) {
    try {
        const name = String(req.body.name || "").trim();
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        if (name.length < 2 || !email || password.length < 8) {
            return res.status(400).json({ message: "Enter your name, a valid email, and a password of at least 8 characters." });
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) return res.status(400).json({ message: "Please enter a valid email address." });
        const existingUser = await User.findOne({ email: email });
        if (existingUser) return res.status(409).json({ message: "An account with this email already exists." });
        const passwordHash = await bcrypt.hash(password, 10);
        const newUser = await User.create({ name: name, email: email, passwordHash: passwordHash });
        const token = createLoginToken(newUser._id.toString());
        return res.status(201).json({
            message: "Account created successfully.",
            token: token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email }
        });
    } catch (error) {
        if (error.code === 11000) return res.status(409).json({ message: "An account with this email already exists." });
        return res.status(500).json({ message: "Could not create your account." });
    }
}

async function login(req, res) {
    try {
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
        const user = await User.findOne({ email: email });
        if (!user) return res.status(401).json({ message: "Email or password is incorrect." });
        const passwordMatches = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatches) return res.status(401).json({ message: "Email or password is incorrect." });
        const token = createLoginToken(user._id.toString());
        return res.status(200).json({
            message: "Login successful.",
            token: token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        return res.status(500).json({ message: "Could not log in right now." });
    }
}

module.exports = { register, login };
