import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import {body,validationResult} from 'express-validator'

let app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "20validation.html"))
})

app.post("/submit",[
    body("username").notEmpty().withMessage("username is mendatory"),
    body("email").isEmail().withMessage("email with '@' is mandatory "),
    body("password").isLength({min:4,max:8}).withMessage("password should be 4 to 8 char long")


    
],(req,res)=>{
    let errors=validationResult(req)
    if(!errors.isEmpty()){
        let errormessage=errors.array().map((error)=>`<li>${error.msg}</li>`).join("")
        res.send(`
            <h3>Form submission failed</h3>
            <div>${errormessage}</div>  
            `)

    }


    else{
        res.send(`data submitted: ${req.body.username} and ${req.body.email}`)
    }

})
app.listen(3000)

