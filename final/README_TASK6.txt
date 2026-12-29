TASK 6 - UPDATE AND REMOVE CART ITEMS

1. Extract this ZIP directly inside your final folder.
2. Replace routes/cartRoutes.js.
3. Replace views/cart.ejs.
4. Keep your existing app.js, .env, models, config, seed.js, public files and header/footer partials.
5. Make sure Task 4 and Task 5 are working first.
6. Run: npm start
7. Open: http://localhost:3000/cart

Features:
- Update quantity using the Update button.
- Quantity 0 or less removes the item.
- Remove button removes one item.
- Clear Cart removes every item.
- Quantity cannot exceed 4 or the product's available stock.
- If a product was deleted from MongoDB, it is removed from the session cart and a flash message is shown.
- Cart totals and shipping are recalculated when the cart page loads.

Test deleted-product handling:
1. Add a product to the cart.
2. Find that product in MongoDB Compass and delete its document.
3. Refresh /cart.
4. The deleted product should disappear and an error message should appear.
