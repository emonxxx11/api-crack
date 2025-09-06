const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// Your Discord webhook (keep this private, don’t post in public)
const WEBHOOK_URL = "https://discord.com/api/webhooks/1413609891343368384/G93fuMZb96F_an8cglwwAPppglNSB5WyitZ9eOYDDFdpxTiHZHdVmmfc1DjddpT7EN0h";

app.post("/send", async (req, res) => {
  try {
    const { content } = req.body;
    await axios.post(WEBHOOK_URL, { content });
    res.json({ success: true, sent: content });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Railway gives PORT automatically
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
