import zlib from 'zlib'

let data = "Meet Me At Restaurant"

zlib.gzip(data, (err, compressed) => {

    if (err) {
        console.log("error in compression")
    } 
    else {
        console.log("Compressed:", compressed.toString())

        zlib.gunzip(compressed, (err, d) => {

            if (err) {
                console.log("error in decompression")
            } 
            else {
                console.log("Decompressed:", d.toString())
            }

        })
    }

})
