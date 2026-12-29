import express from 'express';
import session from 'express-session';
import passport from 'passport';
import LocalStrategy from 'passport-local';

const app = express();
const PORT = process.env.PORT || 4000;

// Temporary in-memory user database
const users = [
    { id: 1, username: "ashwin", email: "ashwin@gmail.com", phone: "9876543210", password: "123456" },
    { id: 2, username: "rahul", email: "rahul@gmail.com", phone: "9876543211", password: "123456" },
    { id: 3, username: "rohan", email: "rohan@gmail.com", phone: "9876543212", password: "123456" },
    { id: 4, username: "aman", email: "aman@gmail.com", phone: "9876543213", password: "123456" },
    { id: 5, username: "karan", email: "karan@gmail.com", phone: "9876543214", password: "123456" }
];

// Parse incoming JSON and URL-encoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Configure server-side session management
app.use(session({
    secret: 'this is implementation', // Secret used to sign the session ID cookie
    saveUninitialized: false, // Don't save unmodified sessions
    resave: false, // Don't save unchanged sessions
    cookie: {
        maxAge: 60000, // Session cookie expires after 60 seconds
        secure: false, // Allow HTTP cookies during development
        httpOnly: true, // Prevent client-side JavaScript from accessing the cookie
        sameSite: 'strict' // Restrict cross-site cookie transmission
    }
}));

// Initialize Passport and enable session-based authentication
app.use(passport.initialize());
app.use(passport.session());

// Configure Local Strategy for email and password authentication
passport.use(new LocalStrategy(
    { usernameField: 'email' },
    (username, password, done) => {
        try {
            // Find a user matching the supplied credentials
            const user = users.find(user =>
                user.email === username && user.password === password
            );

            // Reject authentication if credentials don't match
            if (!user) return done(null, false, { message: "Invalid credentials" });

            // Pass the authenticated user to Passport
            done(null, user);
        }

        catch (err) {
            console.log(err);

            // Forward authentication errors to Passport
            return done(err);
        }
    }
));

// Base route
app.get("/", (req, res) => {
    res.status(200).send({ message: 'this is base route' });
});

// Login route
app.get("/login", (req, res) => {

});

// Start the server
app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`);
});
