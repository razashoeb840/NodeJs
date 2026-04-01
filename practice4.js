import express from 'express'
import {fileURLToPath} from 'url'
import fs from 'fs'
import path from 'path'

let app=express()
let __filename=fileURLToPath(import.meta.url);
let __dirname=path.dirname(__filename)
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"form.html"))

})
let user=[];

app.post("/submit",(req,res)=>{
    let name=req.body.name;
    let email=req.body.email;
    
    let d={
        name:name,
        email:email

    }
    user.push(d);
    fs.writeFileSync("newdata.json",JSON.stringify(user,null,2));

    let row="";
    let p=JSON.parse(fs.readFileSync("newdata.json","utf-8"))
    for(let i=0;i<p.length;i++){
        row+=`
        <tr>
        <td>${p[i].name}</td>
        <td>${p[i].email}</td>
        </tr>
        `
    }


    res.send(`

        <table border=2px>
        <tr>
        
        <th>Name</th>
        <th>email</th>
        </tr>
        ${row}
        </table>
        
        `)
    
})

app.listen(2500)