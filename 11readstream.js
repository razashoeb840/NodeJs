
/////////   read
import fs from 'fs'
// let readstream=fs.createReadStream("pizza.txt",{encoding:"utf-8",start:0,end:5})
// let len=0;

// readstream.on("data",(chunk)=>{
//     console.log("received chunk: ",chunk)
//     len=chunk.length;
// })

// readstream.on("end",()=>{
//     console.log("finished reading the data",len)
// })

// readstream.on("error",(err)=>{
//     console.log("error in reeading the file: ",err)
// })




////////Write


let w=fs.createWriteStream("test.txt")
w.write("prepare pizza")

w.end();

w.on("finish",()=>{
    console.log("finishing writing the  data ");
})
