// TODO: 📋 💡 1. implement a custom middleware called authentication in express.js that checks if the user is an admin or  not . if the url contains ?admin=true , then allow access to the /user and print welcome admin as a response otherwise print no authentication*/// // 


//   import express from "express";
// let app=express()

// let authentication=(req,res,next)=>{
//     let admin=false
//     if(req.query.admin=="true"){
//         admin=true
//         next();
//     }

//     else{
//         res.send("no authentication")
//     }



// }

// app.get("/user",authentication,(req,res)=>{
//         res.send("<i><h1>welcome admin</h1></i>")
//         console.log("admin logged in")
    
    
// })

// app.listen(1400)






//TODO: 📋 create an express application that displays a simple html form asking for as username and password 
//NEXT STEP: ➡️  when the user submit form: 1. middleware should check if both user and password are "admin "  2. if correct then display welcome admin 3. if not correct invalid credential
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

let app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "14practice.html"))
})

let checkAuth = (req, res, next) => {
    let { username, password } = req.body

    if (username === "admin" && password === "admin") {
        next()
    } else {
        res.send("Invalid Credentials")
    }
}


app.post("/submit", checkAuth, (req, res) => {
    res.send("Welcome Admin")
})

app.listen(1000)