import express from "express";

// Initialize Express application
const app = express();

// Use environment PORT or default to 3000
const PORT = process.env.PORT || 3000;

// Base route (GET request)
app.get("/", function (req, res) {
    console.log("hello user");

    // Send HTTP 200 response with JSON data
    res.status(200).send({ msg: "this is base route" });
});

// Start the server and listen for incoming requests
app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`);
});
