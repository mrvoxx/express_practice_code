import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;

// Temporary website users database
const users = [
    { id: "01", name: "ashwin", retention: "10 min" },
    { id: "02", name: "kamlesh", retention: "20 min" },
    { id: "03", name: "raghav", retention: "40 min" },
    { id: "04", name: "arpit", retention: "30 min" }
];

// Base route
app.get("/", (req, res) => {
    res.status(200).send({ msg: "this is base route" });
});

// Get all users or filter users using query parameters
app.get("/api/users", (req, res) => {

    // Extract filter field and search value from query parameters
    const { filter, value } = req.query;

    // Return all users if no filters are provided
    if (!filter && !value) return res.status(200).send(users);

    // Reject requests with incomplete query parameters
    if (filter && !value || !filter && value) {
        return res.status(400).send({ msg: "bad request" });
    }

    // Filter users based on the specified property and value
    const filteredUsers = users.filter((user) => user[filter].includes(value));

    // Return a message if no matching users are found
    if (filteredUsers.length === 0) {
        return res.send({ msg: "bro is tripping" });
    }

    // Return the filtered user records
    return res.status(200).send(filteredUsers);
});

// Start the server
app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`);
});
