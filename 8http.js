import http from 'http'
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})  /// this line specifiy what type of text is it 
    res.write("<h1 style=color:red>this is my first http program</h1>")

    res.end()
})

server.listen(2000,()=>{
    console.log("server is running at port number 3000, second parameter is optional")
})


