import http, { createServer } from 'http';
import fs from 'fs'
let server=createServer((req,res)=>{
    if(req.url==='/'){
        res.end("<h1>This is  home page</h1>")
    }
    else if(req.url=== "/about"){
        res.end("<p>About as welcome </p>")
    }
    else if(req.url=== "/about"){
        res.end("<h1>Contact us</h1>")
    }
    else if(req.url=== "/route"){
        // let ap=fs.createWriteStream("log.txt","utf-8")
        let date=Date()+'\n'
         fs.appendFile("log.txt", date, (err) => {
            if (err) {
                res.end("Error writing file");
            } else {
                res.end(`<h1>${date}</h1>`);
            }
        });

    }


});



    server.listen(1500);


