const express= require('express')
const mongoose = require('mongoose')
require('dotenv').config();


let app = express()
app.use(express.json())

let userSchema  =  mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name Is Required"],
        minlength:[3, "Atleast 3 char Needed In Name"]
    },
    Age:{
        type:Number,
        required:[true, "Age Is Required"],
        min:[16, "Age Should be Atleast 16"],
    },
    email:{
        type:String,
        unique:[true, "Email Already Registered"],
        required:[true, "Please Pass Email Id"]
    },
    password:{
        type:String,
        required:[true, "Password Is Required"],
        minlength:[8, "Min 8 char Are Required"]
    }
},{timestamps:true})


let userModel = mongoose.model("users",userSchema);


app.post("/register",(req,res)=>{
    let body =  req.body;
    userModel.create(body)
    .then(()=>console.log("User Registered"))
    .catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||3000,()=>{
    console.log("Server is Running on port 3000")
})
