import fs from 'fs'
// let content="this is some data"

// let product={
//      id: 1, 
//      name: "laptop",
//      price: 35000, 
//      stock: 9 ,
    
// };
// fs.writeFile("store.txt",JSON.stringify(product,null,6),(err)=>{
//     if(err){        
//         console.log("error ");
//     }
//     else{
//         console.log("data has been shared ")
//     }

//     fs.readFile("store.txt","utf-8",(err,data)=>{
//         if(err){
//              console.log("error")
//         }

//         else{
//             console.log(JSON.parse(data))
//         }
       
//     })
// })
/// 



fs.writeFile("stor.txt","hello",{flag:'wx'},(err)=>{
    if(err){
    console.log("file already exist")
    }

    else{
        console.log("data written")
    }
})



