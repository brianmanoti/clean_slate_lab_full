
const mongoose = require("mongoose");
module.exports = mongoose.model("WipeLog", new mongoose.Schema({
  deviceId: String,
  username: String,
  status: String,
  timestamp: { type: Date, default: Date.now }
}));
