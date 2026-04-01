import express from "express";
let app = express();
import cookieSession  from "cookie-session";
app.use(cookieSession({
    name : "mynewsession",
    keys : ["key1","key2"],
    maxAge: 300000
}))

app.get("/login",(req,res)=>{
    req.session.username="raza"
    res.send("you have logged in with username: " + req.session.username)
})
app.get("/dashboard",(req,res)=>{
    if(req.session.username){
        // res.send("Welcome to your dashboard, " + req.session.username)
        res.redirect("/dashboard")
    }else{
        res.send("Please log in first.")
    }
})

app.listen(3000)