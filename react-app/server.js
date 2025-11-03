const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/reddit", async (req, res) => {
    try {
        const response = await fetch("https://api.reddit.com/r/reactjs");
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error("Error fetching Reddit data:", error);
        res.status(500).json({ error: "Failed to fetch Reddit data" });
    }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(` Proxy server running at http://localhost:${PORT}`);
});

