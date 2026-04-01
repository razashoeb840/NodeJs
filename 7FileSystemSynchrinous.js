/// synchronous system does not require callback system

import fs from 'fs'
let data=fs.readFileSync("pizza.txt","utf-8")
console.log(`contents if tte file is: ${data}`);
console.log("order a bottle of coke")

fs.renameSync("sample.txt","test.txt");