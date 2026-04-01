import zlib from 'zlib'
import fs from 'fs'
let r=fs.createReadStream("test.txt")
let w=fs.createWriteStream("test.txt.gz")
let gzip=zlib.createGzip()
r.pipe(gzip).pipe(w)