import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

//route verbs - In Express.js, route verbs refer to HTTP methods that define what kind of operation a client wants to perform on a server resource.

//website users
const users = [
    {id : "01" ,name : "ashwin", retention : "10 min"},
    {id : "02" ,name : "kamlesh", retention : "20 min"},
    {id : "03" ,name : "raghav", retention : "40 min"},
    {id : "04" ,name : "arpit", retention : "30 min"}
]


//base route
app.get("/", (req,res)=>{
    res.status(200).send({msg : "successful"});
});

//users route
app.get("/api/users",(req,res)=>{
    res.status(200).send(users);
})

//website is being hosted in this port
app.listen(PORT,()=>{
    console.log(`server is running on Port -> ${PORT}`);
})