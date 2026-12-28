import express from "express";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cookieParser());

//base route
app.get("/", (req, res) => {

    res.cookie("name", "ashwin", {
        maxAge: 60000,
        httpOnly: true,
        secure: false,
        sameSite: 'strict'
    });

    res.status(200).send({
        msg: "this is base route"
    });
});

//getting the cookie value
app.get("/api/login", (req, res) => {

    console.log(req.cookies);

    const username = req.cookies.name;

    res.status(200).send({
        msg: "successful",
        name: username
    });
});


//deleting the cookie
app.get("/api/logout", (req, res) => {

    const cookie = req.cookies.name;

    res.clearCookie('name');

    res.status(200).send({
        msg: `cookie name = ${cookie} has been deleted`
    });
});

app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`);
});