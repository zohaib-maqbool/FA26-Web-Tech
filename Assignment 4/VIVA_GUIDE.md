# Viva Guide — Savy Thrift Assignment 4

## MVC
Model stores database structure, View displays EJS pages, Controller contains request logic, and Routes connect URLs to controllers.

## EJS
Express renders `.ejs` templates on the server. Shared navigation and footer are included as partials.

## Database
Mongoose models define Product, User, and Order documents in MongoDB.

## Authentication
Registration hashes passwords with bcrypt. Login compares the submitted password with the stored hash and returns a signed JWT. The auth middleware verifies the token before allowing order creation.

## API
GET products reads products from MongoDB. POST register creates an account. POST login authenticates an account. POST orders accepts product IDs and quantities, checks the products and prices in MongoDB, and saves the order for the authenticated user.

## Important viva point
The browser never supplies the trusted order total. The server calculates the total from database prices to prevent clients from changing prices in developer tools.
