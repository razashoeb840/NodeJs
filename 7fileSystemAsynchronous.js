import  fs from 'fs'

fs.readFile("sample.txt","utf-8",(err,data)=>{      /// we are using  utf-8 because if we use null then the output will be in hexadecimal format
    if(err){
        console.log("no pizza");
    }
    else{
        console.log("pizza served : ",data)
    }
})

console.log("order one bottle of coke")