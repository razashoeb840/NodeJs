// console.log(import.meta.url)

import p from 'path'
import { fileURLToPath } from 'url'


const __filename=fileURLToPath(import.meta.url)

console.log("file name: ",p.basename(__filename))
console.log("directory: ",p.dirname(__filename))
console.log("extension: ",p.extname(__filename))
console.log("object: ",p.parse(__filename))
console.log("fetched property: ",p.parse(__filename).ext)
