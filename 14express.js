import express from 'express'
let app=express()
app.get("/home",(req,res)=>{
    res.end("this is home page")
})
app.get("/contact",(req,res)=>{
    res.end(
        `
        <h1>Contact us here</h1>
        <input type='text' name='message'><br>
        <input type='submit' value='submit' >       `
    )
})

app.listen(2005,()=>{
    console.log("server is running")
})


