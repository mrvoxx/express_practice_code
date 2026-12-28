import express from "express";

const app = express();
const port = process.env.port || 4000;

//website users
const users = [
    {id : "01" ,name : "ashwin", retention : "10 min"},
    {id : "02" ,name : "kamlesh", retention : "20 min"},
    {id : "03" ,name : "raghav", retention : "40 min"},
    {id : "04" ,name : "arpit", retention : "30 min"}
]

//base route
app.get("/",(req,res)=>{
    res.status(200).send({msg : "successfully opened base route"});
    console.log("base server is opened");
})

//all users
app.get("/api/users",(req,res)=>{
    res.status(200).send(users);
})

//finding user with id
app.get("/api/user/:id",(req,res)=>{

    //just printing for fun
    console.log(req.params.id);

    //assining param to id variable
    const id = parseInt(req.params.id);

    if(isNaN(id)) return res.status(400).send({msg : "bad request", type : "not a number"});

    //finding user using find method
    const user = users.find((user)=> parseInt(user.id) === id);

    //if user not found then return status code 404(not found) and msg
    if(!user) return res.status(404).send({msg : "user not found"});

    //if found that send user as a response
    res.status(200).send(user);
})

app.listen(port,function listening(){
    console.log(`server is running on port -> ${port}`);
});