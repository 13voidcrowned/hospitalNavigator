const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    match: [/.+\@.+\..+/, "Please enter a valid email address"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"],
    validate: {
      validator: function (value) {
        return /[!@#$%^&*(),.?":{}|<>]/.test(value);
      },
      message: "Password must contain at least one special character",
    },
  },
  role: {
    type: String,
    enum: ["admin", "doctor", "visitor"],
    default: "visitor",
  },
});

const User = mongoose.model("User", userSchema);
module.exports = User;
