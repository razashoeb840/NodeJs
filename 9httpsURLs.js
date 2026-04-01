import http from 'http';
let server=http.createServer((req,res)=>{
    if(req.url=="/home"){
        res.writeHead(200,{'content-type' : 'text/html'})
        res.end("<h1 style=color:blue>Home page</h1>")
    }
    else if(req.url=="/about"){
        res.writeHead(200,{'content-type' : 'text/html'})
        res.end("<h1 style=color:green>About us page</h1>")

    }
    else{
         res.writeHead(404,{'content-type' : 'text/html'})
        res.end("<p style=color:red>The page you are looking for does not exists</p>")
    }




})

server.listen(3002)