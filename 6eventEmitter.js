import {EventEmitter} from "events"
const booking=new EventEmitter()
booking.on("moviebooking",(user)=>{
    console.log("ticket generated for",user)
})

booking.on("moviebooking",(user)=>{
    console.log("Email sent to",user)
})


booking.on("moviebooking",(user,seatType)=>{
    console.log("booking confirmed for",user,"with seat type",seatType)
})
booking.emit("moviebooking","John","VIP")
booking.emit("moviebooking","Alice","Regular")
booking.emit("moviebooking","raza","Premium")
