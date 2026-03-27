
const { io } = require("socket.io-client");
const { exec } = require("child_process");

const socket = io("http://localhost:5000");
const DEVICE_ID = "lab-pc-1";

socket.on("connect", () => {
  socket.emit("register", DEVICE_ID);
});

socket.on("wipe", ({ username }) => {
  exec(`bash wipe.sh ${username}`, (err, stdout) => {
    socket.emit("wipe:result", {
      deviceId: DEVICE_ID,
      username,
      status: err ? "FAILED" : stdout.trim()
    });
  });
});
