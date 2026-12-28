import express from "express";

const app = express();

//using inbuilt express middleware
app.use(express.json());

const PORT = process.env.PORT || 5000;

//website users
const users = [
    {id : "01" ,name : "ashwin", retention : "10 min"},
    {id : "02" ,name : "kamlesh", retention : "20 min"},
    {id : "03" ,name : "raghav", retention : "40 min"},
    {id : "04" ,name : "arpit", retention : "30 min"}
]

//base route
app.get("/",(req,res)=>{
    res.status(200).send({msg : "this is base route"});
})

app.get("/api/users",(req,res)=>{
    res.status(200).send(users);
})

app.post("/api/users",(req,res)=>{
    const body = req.body;
    
    if(body == null || !body.name || !body.retention){
        console.log("nothing in body");
        return res.status(400).send({msg : "bad request"});
    }

    const newUser = { id : users.length + 1, name : body.name, retention : body.retention};

    users.push(newUser);
    return res.status(201).send(users);

})

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})