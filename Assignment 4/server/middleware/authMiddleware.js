const jwt = require("jsonwebtoken");
function authenticateToken(req, res, next) {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Please log in before placing an order." });
    }
    const token = authorizationHeader.split(" ")[1];
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decodedToken.userId };
        next();
    } catch (error) {
        return res.status(401).json({ message: "Your login session is invalid or has expired." });
    }
}
module.exports = authenticateToken;
