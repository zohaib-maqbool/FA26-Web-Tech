// Make cart count and flash messages available in every EJS view.
module.exports = function flashLocals(req, res, next) {
    const cart = req.session.cart || [];

    // Count total items, including quantities.
    res.locals.cartCount = cart.reduce((total, item) => {
        return total + (Number(item.qty) || 0);
    }, 0);

    // Read and clear flash messages so they appear only once.
    const successMessages = req.flash("success");
    const errorMessages = req.flash("error");

    res.locals.flash = {
        success: successMessages,
        error: errorMessages
    };

    // Keep older views compatible, but prevent duplicate alerts.
    res.locals.successMessages = [];
    res.locals.errorMessages = [];

    next();
};
