TASK 4 — SESSIONS AND ADD TO CART

Extract the ZIP into the existing final/ folder and replace files when asked.

Files added:
- middleware/flashLocals.js
- routes/cartRoutes.js

Files updated:
- app.js
- .env.example
- views/index.ejs
- views/product.ejs

STEP 1 — Install packages (run inside final/):
npm install express-session connect-flash

STEP 2 — Add session secret to .env:
SESSION_SECRET=replace_this_with_a_long_random_secret

Keep your existing MONGO_URI and PORT values. Do not commit .env.

STEP 3 — Start the server:
npm start

STEP 4 — Test:
- Open the home page and click Add to Cart on a product.
- The page should show "<product name> added to cart".
- Open a product detail page, choose quantity and add it.
- Try to add more than 4 of one product; it must not add anything and should show an error with the limit.
- Try a product with stock 0 if you have one; it must not be added.
- Check that adding the same product repeatedly respects the combined quantity limit.

The cart is stored in req.session.cart as an array of { productId, qty } objects.
The session cookie is httpOnly, SameSite=Lax and expires after one hour.

NOTE:
This task implements adding to cart only. The /cart page, update, remove and clear
actions are later tasks.

COMMIT from repository root:
git add final
git commit -m "task4: add session-based shopping cart"
git push origin main
