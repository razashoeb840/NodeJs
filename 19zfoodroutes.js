import express from 'express';
let router=express.Router();
router.get("/food",(req,res)=>{
    res.send("<h1>All foods items .............</h1>");
}
);
router.get("/order",(req,res)=>{
    res.send("<h1>Order your food here</h1>")
});
export default router;
