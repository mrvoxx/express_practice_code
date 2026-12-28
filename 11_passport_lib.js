import express from 'express';
import session from 'express-session';
import passport from 'passport';
import LocalStrategy from 'passport-local';

const app = express();
const PORT = process.env.PORT || 4000;

// Temporary database
const users = [
    { id: 1, username: "ashwin", email: "ashwin@gmail.com", phone: "9876543210", password: "123456" },
    { id: 2, username: "rahul", email: "rahul@gmail.com", phone: "9876543211", password: "123456" },
    { id: 3, username: "rohan", email: "rohan@gmail.com", phone: "9876543212", password: "123456" },
    { id: 4, username: "aman", email: "aman@gmail.com", phone: "9876543213", password: "123456" },
    { id: 5, username: "karan", email: "karan@gmail.com", phone: "9876543214", password: "123456" }
];

app.use(express.json());
app.use(express.urlencoded({extended : false}));

app.use(session({
    secret : 'this is implementation',
    saveUninitialized : false,
    resave : false,
    cookie : {
        maxAge : 60000,
        secure : false,
        httpOnly : true,
        sameSite : 'strict'
    }
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy({usernameField : 'email'},(username,password,done)=>{
    try{
        const user = users.find(user => user.email === username && user.password === password);
        if(!user) return done(null, false, { message: "Invalid credentials" });

        done(null,user);
    }
    
    catch(err){
        console.log(err);
        return done(err);
    }

}));

app.get("/",(req,res)=>{
    res.status(200).send({message : 'this is base route'});
});

app.get("/login",(req,res)=>{

})

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})