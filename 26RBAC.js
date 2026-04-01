import express from 'express';
const app = express();
const users={
    navneet:{role:"admin"},
    Aditya:{role:"teacher"},
    simran:{role:"student"}
}
const permissions={
    admin:["dashboard","users","profile"],
    teacher:["dashboard"],
    student:["profile"] 
}
const getuser=(req,res,next)=>{
    const username=req.headers.username;
    if(!username || !users[username]){
        return res.send("user not found.use ?user=navneet");
    }
    req.user=users[username];
    next();


}
app.use(getuser);

/*-------------------------------------RBAC-------------------------------- */
const checkAccess=(page)=>{
    return (req,res,next)=>{
        const role=req.user.role;
        const pages=page; // Assuming you're passing the page as a URL parameter

        if(permissions[role].includes(pages)){
            next();
        }
        else{
            res.send("Access denied");
        }
    }
}

/*-------------------------------------ROUTES-------------------------------- */
app.get('/dashboard',checkAccess("dashboard"),(req,res)=>{
    res.send("Welcome to the dashboard");
});
app.get('/users',checkAccess("users"),(req,res)=>{
    res.send(" user management page");
});
app.get('/profile',checkAccess("profile"),(req,res)=>{
    res.send(" student profile page");
});
app.listen(3000);