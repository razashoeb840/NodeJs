import express from 'express'
import fs from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'
const app = express();
let __filename = fileURLToPath(import.meta.url);
let __dirname=path.dirname(__filename);
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"form.html"));
})
let count=1;
let user=[];

app.post("/submit",(req,res)=>{
    let username=req.body.username;
    let Email=req.body.email;
    let Age=req.body.age;
    let d={
        id:count,
        name:username,
        age:Age,
        email:Email
    }
    user.push(d)
    fs.writeFileSync("data.json",JSON.stringify(user,2)+"\n")
    let data = fs.readFileSync("data.json","utf-8")
        
            let row="";
           let parsed = JSON.parse(data);
           for(let i=0;i<parsed.length;i++){
            row+=`
            <tr>
            <td>${parsed[i].id}</td>
            <td>${parsed[i].name}</td>
            <td>${parsed[i].age}</td>
            <td>${parsed[i].email}</td>
            </tr>
            `
           }
           
           res.send(`
            <table border=2px>
            <tr> <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            </tr>
            ${row}
            </table>
            `)
        
        
    
    
    count++;


})
app.listen(3000);