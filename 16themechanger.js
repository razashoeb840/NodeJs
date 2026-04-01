import cookieParser from "cookie-parser";
import express from "express";

let app = express();

app.use(cookieParser());
app.use(express.static("."));

app.get("/theme/:mode", (req, res) => {
    let theme = req.params.mode === "dark" ? "dark" : "light";
    res.cookie("theme", theme);
    res.redirect("/");
});

app.get("/", (req, res) => {
    let theme = req.cookies.theme || "light";
    res.send(`
        <html>
        <head>
            <link rel="stylesheet" href="/16practice.css">
        </head>
        <body class="${theme}">
            <h1>Theme Changer</h1>
            <a href="/theme/light"><button id="light">Light Theme</button></a>
            <a href="/theme/dark"><button id="dark">Dark Theme</button></a>
        </body>
        </html>
    `);
});

app.listen(1500);