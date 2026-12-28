import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

//website users
const users = [
    {id : "01" ,name : "ashwin", retention : "10 min"},
    {id : "02" ,name : "kamlesh", retention : "20 min"},
    {id : "03" ,name : "raghav", retention : "40 min"},
    {id : "04" ,name : "arpit", retention : "30 min"}
];

//creating a simple middleware to validate an id
const idValidator = (req,res,next) =>{
    const id = req.params.id;

    //if no param passed
    if(id === undefined) return next();

    //if is not valid
    if(isNaN(parseInt(id))) return res.status(400).send({msg : "invalid id" });
    
    //if passed and valid then moveon
    next();
}

app.get("/",function(req,res){
    console.log("hello user");
    res.status(200).send({msg:"this is base route"});
})

app.get("/api/users{/:id}",idValidator,(req,res)=>{
    const id = parseInt(req.params.id);

    //if no id passed
    if(isNaN(id)) return res.status(200).send(users);

    //finding user
    const user = users.find((user)=>parseInt(user.id) === id);

    //if their is no user with that id
    if(!user) return res.status(404).send({msg : "user not found"});

    res.status(200).send(user);
})

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})