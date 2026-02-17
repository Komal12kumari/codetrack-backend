const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const { protect } = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running...");
});

app.use("/api/auth", authRoutes);

// 🔐 Protected Route
app.get("/api/protected", protect, (req, res) => {
    res.json({
        message: "You accessed protected route",
        user: req.user
    });
});

const problemRoutes = require("./routes/problemRoutes");

app.use("/api/problems", problemRoutes);


module.exports = app;
