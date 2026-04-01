import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
const app=express()
const http=createServer(app)
const io=new Server(http)
import path from 'path'
import { fileURLToPath } from 'url'
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'22client0.html'))
})
io.on('connection',(socket)=>{
    console.log('a client connected')
    // socket.emit("message","welcome to the server ")
    socket.on("message",(msg)=>{
        console.log("recieved message",nsg)
    })
    socket.on('disconnect',()=>{
        console.log('client disconnected')
    })
})
http.listen(3000)