const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const app = express();

app.use(express.json());
app.use("/api/profiles", profileRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to my Portfolio Management System!");
});
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});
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
