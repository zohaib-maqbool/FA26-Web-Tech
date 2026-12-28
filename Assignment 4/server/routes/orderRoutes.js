const express = require("express");
const authenticateToken = require("../middleware/authMiddleware");
const orderController = require("../controllers/orderController");
const router = express.Router();
router.use(authenticateToken);
router.post("/", orderController.createOrder);
module.exports = router;
