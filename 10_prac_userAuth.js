import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import { body, validationResult } from "express-validator";

const app = express();
const PORT = process.env.PORT || 4000;

// Global middleware
app.use(express.json()); // Parse incoming JSON request bodies
app.use(cookieParser()); // Parse cookies attached to incoming requests

// Session configuration
app.use(session({
    secret: 'user sign in implementation', // Secret used to sign the session ID cookie
    saveUninitialized: false, // Don't save sessions until they are modified
    resave: false, // Don't save unchanged sessions
    cookie: {
        maxAge: 30000, // Cookie expires after 30 seconds
        secure: false, // Allow cookies over HTTP (development only)
        httpOnly: true, // Prevent client-side JavaScript from accessing the cookie
        sameSite: 'strict' // Restrict cross-site cookie transmission
    }
}));

// Temporary in-memory user database
const users = [
    { username: "Ashwin", phonenumber: "9876543210", email: "ashwin@example.com", password: "Ashwin@123" },
    { username: "Rahul", phonenumber: "9876543211", email: "rahul@example.com", password: "Rahul@123" },
    { username: "Priya", phonenumber: "9876543212", email: "priya@example.com", password: "Priya@123" },
    { username: "Karan", phonenumber: "9876543213", email: "karan@example.com", password: "Karan@123" },
    { username: "Neha", phonenumber: "9876543214", email: "neha@example.com", password: "Neha@123" },
    { username: "Arjun", phonenumber: "9876543215", email: "arjun@example.com", password: "Arjun@123" }
];

// Base route
app.get("/", (req, res) => {
    res.status(200).send({ msg: "you are in base route" });
});

// Dashboard route
app.get("/dashboard", (req, res) => {
    res.status(200).send({ msg: "this is dashboard" });
});

// Return all registered users
app.get("/api/users", (req, res) => {
    res.status(200).send(users);
});

// User sign-in route with request validation
app.post("/signin",
    [
        // Validate email field
        body('email')
            .trim()
            .notEmpty()
            .withMessage('email field is empty')
            .isEmail()
            .withMessage('enter valid email'),

        // Validate password field
        body('password')
            .trim()
            .notEmpty()
            .withMessage('password field is empty')
            .isLength({ min: 8, max: 16 })
            .withMessage('please input valid password')
    ],
    (req, res) => {

        // Check whether the user is already authenticated
        if (!req.session.email) {

            // Collect validation errors
            const result = validationResult(req);

            if (!result.isEmpty()) {
                const errors = result.array().map((err) => ({
                    path: err.path,
                    message: err.msg
                }));

                return res.status(400).send(errors);
            }

            // Extract credentials from request body
            const { email, password } = req.body;

            // Find matching user credentials
            const user = users.find((user) =>
                user.email.toLocaleLowerCase() === email.toLocaleLowerCase() &&
                user.password === password
            );

            if (!user) return res.status(404).send({ msg: "user not found" });

            // Store authentication details in the session
            req.session.visited = true;
            req.session.email = email;
            req.session.password = password;

            console.log(req.sessionID);

            return res.status(200).send({
                message: `welcome ${user.username}`,
                phone_no: user.phonenumber,
                email: user.email
            });
        }

        // Prevent a different account from using the existing session
        if (req.session.email && req.session.email != req.body.email) {
            return res.status(400).send({
                msg: "bad request",
                reason: "another is account is already logged in"
            });
        }

        // If already authenticated, retrieve the existing user's details
        const user = users.find((user) =>
            user.email.toLocaleLowerCase() === req.session.email.toLocaleLowerCase()
        );

        console.log(req.sessionID);

        return res.status(200).send({
            message: `welcome ${user.username}`,
            phone_no: user.phonenumber,
            email: user.email
        });
    }
);

// User sign-out route
app.get("/signout", (req, res) => {

    // Check whether an active session exists
    if (!req.session.email) {
        return res.status(400).send({
            msg: "you have not logged in"
        });
    }

    // Destroy the server-side session
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send({
                msg: "session destruction failed"
            });
        }

        // Remove the session cookie from the browser
        res.clearCookie("connect.sid");

        return res.status(200).send({
            msg: "successfully logged out"
        });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`);
});
```
