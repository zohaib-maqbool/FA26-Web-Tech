const mongoose = require("mongoose");
async function connectDatabase() {
    const databaseUrl = process.env.MONGODB_URI;
    if (!databaseUrl) {
        throw new Error("MONGODB_URI is missing. Add it to server/.env.");
    }
    await mongoose.connect(databaseUrl);
    console.log("MongoDB connected successfully.");
}
module.exports = connectDatabase;
