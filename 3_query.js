import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;

//website users
const users = [
    {id : "01" ,name : "ashwin", retention : "10 min"},
    {id : "02" ,name : "kamlesh", retention : "20 min"},
    {id : "03" ,name : "raghav", retention : "40 min"},
    {id : "04" ,name : "arpit", retention : "30 min"}
]

app.get("/",(req,res)=>{
    res.status(200).send({msg : "this is base route"});
})

app.get("/api/users",(req,res)=>{
    const {filter,value} = req.query;

    if(!filter && !value) return res.status(200).send(users);
    if(filter && !value || !filter && value) return res.status(400).send({msg : "bad request"});

    const filteredUsers = users.filter((user)=>user[filter].includes(value));
    if(filteredUsers.length === 0) return res.send({msg : "bro is tripping"});
    return res.status(200).send(filteredUsers);
})

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})