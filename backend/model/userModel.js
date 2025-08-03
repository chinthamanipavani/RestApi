const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    name:{
        type: String,
        required:true
    },
    email:{
        type:String,
        require:true,
    },
    password:{
        type:String,
        require:true
    },
    confirmPassword:{
        type:String,
        require:true
    },
    address:{
        type:String,
        require:true
    }
})
const user=mongoose.model("User",userSchema)
module.exports=user;