import express from 'express';
import cookieParser from 'cookie-parser';

let app = express();

app.use(cookieParser());

app.get("/setcookie", (req, res) => {
    res.cookie("course", "javascript");
    res.send("cookie set");
});

app.get("/fetchcookie", (req, res) => {
    res.send(req.cookies);
});

app.get("/clearcookie", (req, res) => {
    res.cookie("course", "", { maxAge: -1 });
    res.send("cookie deleted");
});

app.listen(1600);