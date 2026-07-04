const mongoose = require("mongoose");

const connectiondb = async () => {
  try {
    console.log(process.env.MONGODB_URL);

    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("Name:", error.name);
    console.log("Message:", error.message);
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectiondb;