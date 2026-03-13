const mongoose = require("mongoose");
require("dotenv").config();

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      user: "sarasmu",
      pass: "6NF4FdgbgiBZnOkJ",
    });
    console.log("DB Connected successfully.");
  } catch (error) {
    console.log("error connecting db >> ", error);
  }
}

module.exports = connectToDB;
