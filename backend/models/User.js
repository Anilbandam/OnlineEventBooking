const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  provider: { type: String, default: "local" },
  avatar: {
    type: String,
    default: null
  },
  isVerified: { type: Boolean, default: false },
  isApproved: {
    type: Boolean,
    default: false
  },
  isOrganiser: {
    type: Boolean,
    default: false
  },
  organiserStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("User", userSchema);
