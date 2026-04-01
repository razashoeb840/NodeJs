import http from 'http';
import fs from 'fs'
let server=http.createServer((req,res)=>{
    if(req.url==="/fetch"){
        
        fs.readFile("student.txt","utf-8",(err,data)=>{
            if(err){
                res.writeHead(404,{'content-type' : 'text/html'})
                res.end("<p style=color:red>error in fetching the data</p>")

            }
            else{
                res.writeHead(200,{'content-type' : 'text/html'})
                res.end(`<pre style=color:green fontsize:50>${data}</pre>`)
              
            }


        })
    }
})

server.listen(5000)



