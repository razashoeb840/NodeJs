import express from 'express';
import jwt from 'jsonwebtoken';
const app = express();
let SECRET="key123";
app.use(express.json());
app.post('/login',(req,res)=>{
    const {username,password}=req.body;
    if(username==="raza" && password==="1234"){
        let token=jwt.sign({username:"raza"},SECRET,{expiresIn:'10m'});
        res.send(token);
    }
    else{
        res.end("Invalid credentials");

    }
});
app.get('/dashboard',(req,res)=>{
    let authHeader=req.headers.authorization;
    if(!authHeader){
        return res.send("No token provided");
    }
    let token=authHeader.split(' ')[1];
    jwt.verify(token,SECRET,(err)=>{
        if(err){
            return res.send("Invalid token");
        }
        res.send("Welcome to the dashboard");
    });


});
app.listen(3000);