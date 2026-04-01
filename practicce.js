import express from 'express'
import fs from 'fs'
let app=express();
let count=1;

app.get("/date",(req,res)=>{
    let now=new Date();
    let date=now.toLocaleDateString();
    let time=now.toLocaleTimeString();

    let row=count+ " | " +date + " | "+time+"\n";
    fs.appendFile("data.txt",row,(err)=>{
        if(err){
            console.log("error")
        }
    })
    count++;
    let content=fs.readFileSync("data.txt","utf8");

    res.send(content);
})

app.listen(3000)