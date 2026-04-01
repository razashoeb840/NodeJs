// import http from 'http'
// import fs from 'fs'

// const server = http.createServer((req, res) => {

//     if (req.url === "/") {
//         res.writeHead(200, { 'Content-Type': 'text/html' })
//         res.end(`
//             <h2>Click the button to view the data</h2>
//             <a href="/fetch">
//                 <button>Fetch data</button>
//             </a>
//         `)
//     }

//     else if (req.url === "/fetch") {
//         fs.readFile("data.json", "utf-8", (err, data) => {

//             if (err) {
//                 res.writeHead(404, { 'Content-Type': 'text/html' })
//                 res.end("<p style='color:red'>error in fetching the data</p>")
//             }
//             else {
//                 // res.writeHead(200, { 'Content-Type': 'text/html' })
//                 // res.end(`<pre style="color:blue; font-size:18px">${data}</pre>`)

//                 let d = JSON.parse(data)
//                 let rows="";
//                 for (let i = 0; i < d.length; i++) {
//                     rows +=
//                         `
//                     <tr>
//                     <td>${d[i].id}</td>
//                         <td>${d[i].name}</td>
                        
//                         <td>${d[i].price}</td>
//                         </tr>
                    
//                     `
//                 }
//                 res.writeHead(200, { 'Content-Type': 'text/html' })
//                 res.end(  `

//                     <table border=1px>
//                     <tr style="background-color:teal">
//                          <th >ID</th>
//                          <th>NAME</th>
//                          <th>PRICE</th>

//                     </tr>

//                     ${rows};
//                     </table>
                    
//                   `)


//             }

//         })
//     }

// })

// server.listen(2001)




import http from 'http'
import fs from 'fs'
let server = http.createServer((req, res)=>{
    if(req.url=="/"){
        res.writeHead(200, {'content-type':'text/html'})
        res.end(`
            <h2>Click on the button to view the data</h2>
            <a href='/fetchdata'>
           <button>View</button>
            </a>
            `
        )
    }
    else if(req.url == "/fetchdata"){
        fs.readFile("data.json", "utf-8", (err, data)=>{
            if(err){
                res.writeHead(404, {'content-type':'text/html'})
                res.end("<p style=color:red>No data found</p>")
            }
            else{
                let parseddata = JSON.parse(data)
                let rows=''
                for(let i=0; i<parseddata.length;i++){
                    rows += `
                    <tr>
                    <td>${parseddata[i].id}</td>
                    <td>${parseddata[i].name}</td>
                    <td>${parseddata[i].price}</td>
                    <tr>
                    `
                }
                res.writeHead(200, {'content-type':'text/html'})
                res.end(`
                    <table border=1>
                    <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    </tr>
                    ${rows}
                    </table>
                    `)

            }
        })
    }
    else{
         res.writeHead(404, {'content-type':'text/html'})
         res.end("<p style=color:red> This page does not exist</p>")
    }
})
server.listen(3000)



