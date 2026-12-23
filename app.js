const express = require("express");

const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(express.json());

// Profile routes
app.use("/api/profiles", profileRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to my Portfolio Management System!");
});

// 404 - Route not found
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handling
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Internal server error"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});