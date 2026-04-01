/// create and register an event for calculating the percentage of three students and emit the same
import {EventEmitter} from "events"
const student=new EventEmitter()
student.on("percentage",(student1,sub1,sub2,sub3,sub4,sub5)=>{
    let per1=((sub1+sub2+sub3+sub4+sub5)/500)*100
    console.log("Percentage of",student1,"is" ,per1,"%")

})

student.emit("percentage","raza",80,90,70,90,60);
student.emit("percentage","shoeb",75,80,90,94,75)

student.emit("percentage","M.S.Raza",100,98,92,95,85)
