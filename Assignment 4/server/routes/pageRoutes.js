const express = require("express");
const pageController = require("../controllers/pageController");
const router = express.Router();
router.get("/", pageController.showHome);
router.get("/product", pageController.showProduct);
router.get("/cart", pageController.showCart);
router.get("/login", pageController.showLogin);
router.get("/register", pageController.showRegister);
module.exports = router;
