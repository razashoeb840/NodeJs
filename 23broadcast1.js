// sending the  message to all the connected clients 
// there are different level of broadcasting the message 

import express from 'express'
let app = express();

import { createServer } from 'http'   
import { Server } from 'socket.io'    

let http = createServer(app)
let io = new Server(http)

import path from 'path'
import { fileURLToPath } from 'url';

let __filename = fileURLToPath(import.meta.url)
let __dirname = path.dirname(__filename)

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '23broadcast.html'))
})

let clients = 0;

// 🔥 BUILT-IN EVENT (connection)
io.on('connection', (socket) => {

    clients++;
    socket.emit('broadcastmsg', 'Welcome to the server!')
    // this will send the number of clients to all the connected clients
    // 🔥 CUSTOM EVENT (broadcastmsg)
    socket.broadcast.emit('broadcastmsg', 'Number of clients connected : ' + clients)

    // 🔥 BUILT-IN EVENT (disconnect)
    socket.on('disconnect', () => {

        clients--;

        // this will send the number of clients to all the connected clients
        // 🔥 CUSTOM EVENT (broadcastmsg)
       
        socket.broadcast.emit('broadcastmsg', '<h1>Number of clients: </h1>' + clients)
    })
})

http.listen(2000)