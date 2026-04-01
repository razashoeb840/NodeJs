import express from 'express'
import fs from 'fs'

let app=express();


app.use(express.urlencoded({extended:true}))


app.get("/",(req,res)=>{
    res.send(`
        <form action="/submit" method="post">
        <input type="text" name="username" placeholder="username"><br>
        <input type="email" name="email" placeholder="email">
        <button>Submit</button>
        </form>
        `)
})

let count=1;

app.post("/submit",(req,res)=>{
    let name=req.body.username;
    let email=req.body.email;

    let row=count +" | "+ name+ " | "+email+"\n";

    fs.appendFile("entry.txt",row,(err)=>{
        if(err) console.log("err");
        
    })
    count++;


    res.send("done")





})

app.listen(5000)