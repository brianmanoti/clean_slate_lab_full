
import React, { useState, useEffect } from "react";
import axios from "axios";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [logs, setLogs] = useState([]);
  const [deviceStatus, setDeviceStatus] = useState({});

  useEffect(() => {
    socket.on("device:online", deviceId => {
      setDeviceStatus(prev => ({...prev, [deviceId]: "online"}));
    });
  }, []);

  const wipe = async () => {
    await axios.post("http://localhost:5000/admin/wipe", {
      deviceId: "lab-pc-1",
      username: "student1"
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>CleanSlate Lab Admin</h1>
      <button onClick={wipe}>🔥 Wipe Device</button>
      <h2>Device Status</h2>
      <pre>{JSON.stringify(deviceStatus, null, 2)}</pre>
      <h2>Logs</h2>
      <pre>{JSON.stringify(logs, null, 2)}</pre>
    </div>
  );
}

export default App;
