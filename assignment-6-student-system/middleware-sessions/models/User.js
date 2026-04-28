const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  lastLogin: Date,
  lastActive: Date,
  isDeleted: { type: Boolean, default: false }
});

// soft delete filter
userSchema.pre(/^find/, function (next) {
  this.find({ isDeleted: false });
  next();
});

module.exports = mongoose.model("User", userSchema);