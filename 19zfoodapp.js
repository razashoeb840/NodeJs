import express from 'express'
import foodroutes from "./19zfoodroutes.js"

let app=express();
app.use("/tasty",foodroutes)

app.listen(3000)