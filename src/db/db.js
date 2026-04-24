const mongoose = require("mongoose");

async function connectDb() {
  await mongoose.connect("mongodb://localhost:27017/yt-backend");

  console.log("db connected");
}

module.exports = connectDb;
