import express from "express";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

//website users
const users = [
    {id : "01" ,name : "ashwin", retention : "10 min"},
    {id : "02" ,name : "kamlesh", retention : "20 min"},
    {id : "03" ,name : "raghav", retention : "40 min"},
    {id : "04" ,name : "arpit", retention : "30 min"}
]

app.get("/",(req,res)=>{
    console.log("user entered base route");
    res.status(200).send({msg : "this is your base route "});
})

app.get("/api/users",(req,res)=>{
    console.log("user entered this users route");
    res.status(200).send(users);
})

app.patch("/api/users", (req, res) => {

    // Extract id, name and retention from request body
    const { id, name, retention } = req.body;

    // Check if ID is provided
    if (!id) {
        return res.status(400).send({ msg: "Entry doesn't have ID" });
    }

    // Check if at least one field is provided for updating
    else if (!name && !retention) {
        return res.status(400).send({
            msg: "Provide name or retention to update"
        });
    }

    // Find the user using ID
    const user = users.find((user) =>
        parseInt(user.id) === parseInt(id)
    );

    // Check if user exists
    if (!user) {
        return res.status(404).send({ msg: "User not found" });
    }

    console.log("patching.....");
    // Update the provided fields
    if (name) user.name = name;
    if (retention) user.retention = retention;

    // Return the updated users array
    return res.status(200).send(users);

});

app.put("/api/users", (req, res) => {

    const { id, name, retention } = req.body;

    // Checking whether all required data is provided
    if (!id || !name || !retention) {
        return res.status(400).send({
            msg: "id, name and retention are required"
        });
    }

    // Finding the user in the original users array
    const user = users.find((user) => user.id === String(id));

    // Checking whether the user exists
    if (!user) {
        return res.status(404).send({ msg: "user not found" });
    }

    // Replacing the entire user entry
    user.name = name;
    user.retention = retention;

    console.log("replacing user.....");

    return res.status(200).send(users);

});

app.delete("/api/users/:id", (req, res) => {

    const { id } = req.params;

    // Finding the index of the user in the original array
    const userIndex = users.findIndex((user) => user.id === String(id));

    // Checking whether the user exists
    if (userIndex === -1) {
        return res.status(404).send({ msg: "user not found" });
    }

    console.log("deleting user.....");

    // Removing one element from the original array at userIndex
    const deletedUser = users.splice(userIndex, 1);

    return res.status(200).send({
        msg: "user deleted successfully",
        deletedUser: deletedUser[0],
        users: users
    });

});

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})