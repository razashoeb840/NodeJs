import { createServer } from 'net';
const server = createServer((socket) => {
    console.log('client connected');
    socket.on('data', (data) => {
        console.log('received: ' + data.toString());
        socket.write('hello client');
    });
    socket.on('end', () => {
        console.log('client disconnected');
    }); 
});
server.listen(3000)