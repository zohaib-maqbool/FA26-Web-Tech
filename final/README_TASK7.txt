TASK 7 - CUSTOM MIDDLEWARE

FILES IN THIS ZIP
- middleware/flashLocals.js
- middleware/requestLogger.js
- app.js
- header_snippet/header_task7_snippet.ejs
- README_TASK7.txt

STEP 1 - COPY FILES
Extract this ZIP directly into your final folder.
Replace app.js when prompted.
Copy the middleware folder into final. Do not replace unrelated files.

STEP 2 - UPDATE YOUR HEADER
Do NOT replace your existing views/partials/header.ejs because it contains your Savy Thrift design.
Open it:
    notepad .\views\partials\header.ejs

Open header_snippet/header_task7_snippet.ejs from this ZIP.
Copy the Cart link into your existing navigation bar.
Copy the flash alert block after the navigation bar and before the page's main content begins.
Save header.ejs.

STEP 3 - CHECK .ENV
Your .env must contain:
    MONGO_URI=your_existing_mongodb_connection_string
    SESSION_SECRET=your_private_random_secret
    PORT=3000

Keep your existing MONGO_URI. Do not share or commit .env.

STEP 4 - START
    npm start

STEP 5 - TEST
- Open the home page and check the Cart badge.
- Add a product. The cart badge should increase by the quantity added.
- Visit another page. The cart count should remain visible.
- Trigger a success or error message. It should appear once in the shared header on the next page.
- Check the terminal. Each request should log method, URL, status code and response time.

EXAMPLE REQUEST LOG
GET / 200 - 12.34 ms
POST /cart/add/PRODUCT_ID 302 - 18.20 ms
GET /cart 200 - 9.50 ms

IMPORTANT
The middleware runs before application routes.
requestLogger uses the response "finish" event so it can log the final HTTP status code and total response time.
flashLocals reads flash messages once and exposes them through res.locals.flash.
It also sets res.locals.cartCount by summing the quantities in the session cart.

After testing, commit from the repository root:
    cd ..
    git add final
    git commit -m "task7: add custom middleware and cart count"
    git push origin main
