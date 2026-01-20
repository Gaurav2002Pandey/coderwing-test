const mongoose = require("mongoose");

const connectDB =  () => {
      mongoose.connect(5000);
      console.log("MongoDB connected");

};

module.exports = connectDB;
