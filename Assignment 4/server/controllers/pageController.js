function showHome(req, res) {
    res.render("index", { title: "Savy Thrift | Thrift Smart. Dress Different.", activePage: "home" });
}
function showProduct(req, res) {
    res.render("product", { title: "Product Details | Savy Thrift", activePage: "product" });
}
function showCart(req, res) {
    res.render("cart", { title: "Your Cart | Savy Thrift", activePage: "cart" });
}
function showLogin(req, res) {
    res.render("login", { title: "Login | Savy Thrift", activePage: "login" });
}
function showRegister(req, res) {
    res.render("register", { title: "Create Account | Savy Thrift", activePage: "register" });
}
module.exports = { showHome, showProduct, showCart, showLogin, showRegister };
