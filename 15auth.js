export function auth(req,res,next){
    let {username,password}=req.query;
    if(username=="admin" && password=="admin"){
        next()
    }   
    else{
        res.send("Invalid Credentials")
    }
}