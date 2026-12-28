import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(session({
    secret : "hello world",//session secret
    saveUninitialized : false,
    resave : false,
    cookie :{
        maxAge : 30000,
        secure : false,
        httpOnly : true,
        sameSite : 'strict'
    }
}))

app.use(cookieParser());

app.get("/",(req,res)=>{
    console.log("you are in base route");

    //print whole session info
    console.log(req.session);

    //print session id
    console.log(req.sessionID);

    req.session.visited = true;
    res.status(200).send({msg : 'this is base route'});
});

app.get("/signin")

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
});