import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import { body, validationResult } from "express-validator";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cookieParser());

app.use(session({
    secret: 'user sign in implementation',
    saveUninitialized: false,
    resave: false,
    cookie: {
        maxAge: 30000,
        secure: false,
        httpOnly: true,
        sameSite: 'strict'
    }
}));

//users
const users = [
    { username: "Ashwin", phonenumber: "9876543210", email: "ashwin@example.com", password: "Ashwin@123" },
    { username: "Rahul", phonenumber: "9876543211", email: "rahul@example.com", password: "Rahul@123" },
    { username: "Priya", phonenumber: "9876543212", email: "priya@example.com", password: "Priya@123" },
    { username: "Karan", phonenumber: "9876543213", email: "karan@example.com", password: "Karan@123" },
    { username: "Neha", phonenumber: "9876543214", email: "neha@example.com", password: "Neha@123" },
    { username: "Arjun", phonenumber: "9876543215", email: "arjun@example.com", password: "Arjun@123" }
];

app.get("/", (req, res) => {
    res.status(200).send({ msg: "you are in base route" });
})

app.get("/dashboard", (req, res) => {
    res.status(200).send({ msg: "this is dashboard" });
})

app.get("/api/users", (req, res) => {
    res.status(200).send(users);
})

app.post("/signin",
    [
        body('email')
            .trim()
            .notEmpty()
            .withMessage('email field is empty')
            .isEmail()
            .withMessage('enter valid email'),
        body('password')
            .trim()
            .notEmpty()
            .withMessage('password field is empty')
            .isLength({ min: 8, max: 16 })
            .withMessage('please input valid password')
    ],
    (req, res) => {
        if (!req.session.email) {
            const result = validationResult(req);

            if (!result.isEmpty()) {
                const errors = result.array().map((err) => ({
                    path: err.path,
                    message: err.msg
                }));

                return res.status(400).send(errors);
            }

            const { email, password } = req.body;
            const user = users.find((user) => user.email.toLocaleLowerCase() === email.toLocaleLowerCase() && user.password === password);

            if (!user) return res.status(404).send({ msg: "user not found" });

            req.session.visited = true;
            req.session.email = email;
            req.session.password = password;

            console.log(req.sessionID);

            return res.status(200).send({ message: `welcome ${user.username}`, phone_no: user.phonenumber, email: user.email });
        }

        if (req.session.email && req.session.email != req.body.email) {
            return res.status(400).send({
                msg: "bad request",
                reason: "another is account is already logged in"
            });
        }

        //if already authenticated then follow this branch 
        const user = users.find((user) => user.email.toLocaleLowerCase() === req.session.email.toLocaleLowerCase());

        console.log(req.sessionID);

        return res.status(200).send({ message: `welcome ${user.username}`, phone_no: user.phonenumber, email: user.email });
    }
);

app.get("/signout", (req, res) => {
    if (!req.session.email) {
        return res.status(400).send({
            msg: "you have not logged in"
        });
    }

    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send({
                msg: "session destruction failed"
            });
        }

        res.clearCookie("connect.sid");

        return res.status(200).send({
            msg: "successfully logged out"
        });
    });
});

app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`);
})