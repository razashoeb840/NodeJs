

import {createConnection} from 'net'
const client=createConnection({port: 3000},()=>{
    console.log('connected to server')
    client.write('hello server')
}
)
client.on('data',(data)=>{
    console.log(data.toString())
    client.end()
})
client.on('end',()=>{
    console.log('disconnected from server')
})
