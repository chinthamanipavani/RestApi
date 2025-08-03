const express=require("express")
const {getUsers,createUser,updateUser,deleteUser,loginUser}=require ("../controller/userController")


const route=express.Router()

// route.get("/greet",greet)
route.get("/get",getUsers)
route.post("/register",createUser)
route.post("/login", loginUser);
route.put("/update/:id",updateUser)
route.delete("/delete/:id",deleteUser)




module.exports=route;


