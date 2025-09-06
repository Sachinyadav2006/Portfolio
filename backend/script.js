const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/data").then(()=>console.log("connected"))

const userSchema = new mongoose.Schema({
    name : String,
    email:String,
    message:String
})
 
const User = mongoose.model("User",userSchema)

app.post("/register",async(req,res)=>{
   try{
     const {name,email,message}= req.body;

    const newuser = new User({name,email,message});
    await newuser.save();
        res.status(201).json({ success: true, message: "User saved successfully!" });


   }catch(err){
    console.log(err)
     res.status(500).json({ success: false, message: "Server error" });
   }
})







app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})