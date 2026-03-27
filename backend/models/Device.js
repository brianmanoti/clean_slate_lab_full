
const mongoose = require("mongoose");
module.exports = mongoose.model("Device", new mongoose.Schema({
  deviceId: String,
  name: String,
  status: { type: String, default: "offline" }
}));
