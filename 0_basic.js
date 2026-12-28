import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/",function(req,res){
    console.log("hello user");
    res.status(200).send({msg:"this is base route"});
})

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})