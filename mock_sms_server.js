// mock_sms_server.js
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
app.use(bodyParser.json());

const allocations = {}; // { id: { phone, otp, messages: [] } }

app.post("/request_number", (req, res) => {
  const id = Date.now().toString(36) + Math.floor(Math.random() * 1000);
  const phone = "+100000" + Math.floor(Math.random() * 900000 + 100000);
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  allocations[id] = { phone, otp, messages: [] };

  // Simulate SMS arrival after short delay (1.5s)
  setTimeout(() => {
    allocations[id].messages.push({
      from: "Service",
      text: `Your code is ${otp}`,
    });
  }, 1500);

  res.json({ id, phone });
});

app.get("/poll/:id", (req, res) => {
  const id = req.params.id;
  const entry = allocations[id];
  if (!entry) return res.status(404).json({ error: "not found" });
  res.json({ messages: entry.messages });
});

app.post("/release/:id", (req, res) => {
  delete allocations[req.params.id];
  res.json({ ok: true });
});

const PORT = 3001;
app.listen(PORT, () =>
  console.log(`Mock SMS server running at http://localhost:${PORT}`)
);
