import express from "express";
let app=express()
let logger=(req,res,next)=>{
    console.log("before logging in");
    next();
    console.log("after logging in");
}
// app.use(logger)

app.get("/home",(req,res)=>{
   console.log("home page");
   res.send()
})

// app.use(logger)


app.get("/products",logger,(req,res)=>{   // we can use middleware in specific route also as a parameter


    console.log("This is products page");
     res.send()
})


app.listen(2010)



