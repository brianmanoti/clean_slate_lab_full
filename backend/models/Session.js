
const mongoose = require("mongoose");
module.exports = mongoose.model("Session", new mongoose.Schema({
  userId: String,
  deviceId: String,
  startTime: Date,
  active: Boolean
}));
