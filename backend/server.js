
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1/labwipe_full", { useNewUrlParser: true, useUnifiedTopology: true });

const User = require("./models/User");
const Device = require("./models/Device");
const Session = require("./models/Session");
const WipeLog = require("./models/WipeLog");

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Socket.io
io.on("connection", (socket) => {
  console.log("Device connected:", socket.id);

  socket.on("register", (deviceId) => {
    socket.join(deviceId);
    io.emit("device:online", deviceId);
  });

  socket.on("wipe:result", async (data) => {
    await WipeLog.create({
      deviceId: data.deviceId,
      username: data.username,
      status: data.status
    });
  });
});

// Auth placeholder route
app.post("/auth/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ msg: "Invalid" });
  res.json({ token: "FAKETOKEN", user });
});

// Admin wipe
app.post("/admin/wipe", async (req, res) => {
  const { deviceId, username } = req.body;
  io.to(deviceId).emit("wipe", { username });
  await WipeLog.create({ deviceId, username, status: "REQUESTED" });
  res.json({ msg: "Wipe triggered" });
});

server.listen(5000, () => console.log("Server running on 5000"));
