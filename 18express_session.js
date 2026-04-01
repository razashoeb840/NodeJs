import express from "express";
let app = express();
import session from "express-session";
app.use(session({
    secret : "mysecretkey",
    resave : false,
    saveUninitialized : true,
  
}))

app.get("/login",(req,res)=>{
    req.session.user={
        username : "raza",
        email : "raza@example.com" 
    }

    res.redirect("/dashboard")
     
    })


app.get("/dashboard",(req,res)=>{
       if(req.session.user){
            res.send("Welcome to your dashboard, " + req.session.user.username)
        }else{
            res.send("Please log in first.")
        }
})
app.get("/logout",(req,res)=>{
    req.session.destroy()
    res.send("You have logged out.")
})
      
app.listen(3001)
