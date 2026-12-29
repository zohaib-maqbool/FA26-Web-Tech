TASK 5 - CART PAGE

1. Extract this ZIP directly inside the final folder.
2. Replace routes/cartRoutes.js when asked.
3. Add the new views/cart.ejs file. Keep your existing partials and public files.
4. Make sure Task 4 is working first. The cart page uses the session cart created by Task 4.
5. Start the app with: npm start
6. Open: http://localhost:3000/cart

What this task adds:
- GET /cart route.
- One Product.find() query using MongoDB $in to load cart products.
- Line totals, subtotal, shipping and grand total calculated on the server.
- Rs. 200 shipping below Rs. 2,100.
- Free shipping at Rs. 2,100 or above.
- Empty-cart message and Continue Shopping link.

Do not replace .env, models/Product.js, config/db.js, seed.js, app.js, or your header/footer partials for this task.
