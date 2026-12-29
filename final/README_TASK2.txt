TASK 2 — MONGOOSE MODEL AND SEED SCRIPT

Files included:
- config/db.js
- models/Product.js
- seed.js
- app.js (updated to connect to MongoDB before starting)
- .env.example

Your values:
N = 21
P = 9 products
Q = 4 (used in the cart task)
T = Rs. 2,100 (used in the shipping task)

IMPORTANT:
1. Extract these files into the existing final/ folder and allow app.js and .env.example to be replaced.
2. Create your own .env file in final/ (do not upload it to GitHub).
3. Put your real MongoDB connection string in MONGO_URI.
4. Run npm run seed to replace the products collection with exactly 9 products.
5. Run npm start to start the application.

The seed script uses deleteMany({}) before insertMany(), so running it again replaces
the old seed data instead of adding duplicate copies.

Do not commit node_modules/ or .env.
