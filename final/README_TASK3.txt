TASK 3 — SHOW PRODUCTS FROM MONGODB

Replace these files inside final/:
- routes/pageRoutes.js
- views/index.ejs
- views/product.ejs
- app.js

Add these new files:
- views/not-found.ejs
- views/server-error.ejs

Do not replace your existing views/partials/header.ejs or footer.ejs.
Do not replace your CSS, assets, Product model, db connection or seed script.

How it works:
- GET / uses Product.find() and sends products to index.ejs.
- index.ejs loops over products and displays cards. There are no hard-coded product cards.
- GET /products/:id validates the MongoDB ObjectId, then uses Product.findById().
- Invalid IDs and missing products show a styled 404 page.
- Unknown URLs show a 404 page.
- The final four-parameter middleware logs server errors and shows a generic 500 page.

TESTING:
1. Make sure MongoDB is running and that Task 2 seeding succeeded.
2. In final/, run: npm start
3. Open http://localhost:3000
4. Open a product by clicking a card.
5. Test invalid product ID: http://localhost:3000/products/abc
6. Test unknown URL: http://localhost:3000/this-page-does-not-exist

EMPTY COLLECTION TEST:
In MongoDB Compass, open savy_thrift > products and delete all documents.
Refresh http://localhost:3000. It should show: No products available
Then restore the 9 products by stopping the server and running: npm run seed

COMMIT:
From repository root:
git add final
git commit -m "task3: load products from MongoDB"
git push origin main
