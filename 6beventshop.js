import {EventEmitter} from 'events'
let myemitter=new EventEmitter()
myemitter.setMaxListeners(25);     /// the maximum listners are 10 that's why we are using setmaxlistner 
for(let i=1;i<=25;i++){
    myemitter.on('event',()=>{
        
        console.log(`listner  ${i} called`)

    })
}

myemitter.emit('event')