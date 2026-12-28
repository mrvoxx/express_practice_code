import express from "express";
import expressValidator from "express-validator";

const app = express();
const {param,query,body,validationResult} = expressValidator;
const PORT = process.env.PORT || 3000;

//users
const users = [
  { username: "Ashwin", phonenumber: "9876543210", email: "ashwin@example.com", password: "Ashwin@123" },
  { username: "Rahul", phonenumber: "9876543211", email: "rahul@example.com", password: "Rahul@123" },
  { username: "Priya", phonenumber: "9876543212", email: "priya@example.com", password: "Priya@123" },
  { username: "Karan", phonenumber: "9876543213", email: "karan@example.com", password: "Karan@123" },
  { username: "Neha", phonenumber: "9876543214", email: "neha@example.com", password: "Neha@123" },
  { username: "Arjun", phonenumber: "9876543215", email: "arjun@example.com", password: "Arjun@123" }
];

app.get("/",(req,res)=>{
    console.log("we are in the base route");
    res.status(200).send({msg : "this is base route"});
});

app.get("/api/users",(req,res)=>{

    console.log("returning all the users...");
    res.status(200).send(users);
})

//validating our name using express-validator and then searching
app.get("/api/users/:username",
    param('username')
    .trim()
    .notEmpty()
    .withMessage("field is empty")
    .isLength({min : 3,max : 12}),(req,res)=>{
    
    const error = validationResult(req);

    //printing if error or not
    console.log(error);

    //checking if their is any error
    if(!error.isEmpty()) return res.status(400).send({msg : error});    
    
    const name = req.params.username.toLocaleLowerCase();

    const user = users.find((user)=>user.username.toLocaleLowerCase() == name);
    if(!user) return res.status(400).send({msg : "user not found"});

    res.status(200).send({msg : "user find successfully", found : user});
});

app.get("/api/user",[
    query('phonenumber')
    .optional()
    .trim()
    .notEmpty()
    .withMessage("number field is empty")
    .isMobilePhone("en-IN")
    .withMessage("given number is not a phone number"),
    query('email')
    .optional()
    .trim()
    .notEmpty()
    .withMessage("email field is empty")
    .isEmail()
    .withMessage("entry is not an email")
    ],(req,res)=>{

        const Result = validationResult(req);

        //error handling
        if(!Result.isEmpty()){
            const errors = Result.array().map((err)=>({
                path : err.path,
                message : err.msg
            }));

            return res.status(400).send(errors);
        };

        const phonenumber = req.query.phonenumber;
        const email = req.query.email;

        if(!phonenumber && !email) return res.status(200).send(users);

        let user;

        if(phonenumber && !email){
            user = users.find((user)=>user.phonenumber == phonenumber);
        }
        if(!phonenumber && email){
            user = users.find((user)=>user.email.toLocaleLowerCase() == email.toLocaleLowerCase());
        }

        if(phonenumber && email){
            user = users
            .find((user)=>user.email.toLocaleLowerCase() == email.toLocaleLowerCase() && user.phonenumber == phonenumber);
        }

        if(!user) return res.status(404).send({msg : "user not found"});

        return res.status(200).send(user);
})

app.listen(PORT,()=>{
    console.log(`your server is running on http://localhost:${PORT}`);
})