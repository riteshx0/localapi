const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 9999;

app.use(bodyParser.json());

// Endpoint to receive messages from PolicyCenter
app.post("/accountCreated", (req, res) => {
    console.log("✅ Message received from PolicyCenter:", req.body);

    // Send back ACK
    res.json({
        status: "ACK",
        message: "Received account creation data",
        timestamp: new Date(),
    });
});

app.listen(PORT, () => {
    console.log(`🚀 External system running at http://localhost:${PORT}`);
});
