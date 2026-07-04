const usermodel= require("../models/usermodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")




const createduser=(req,res)=>{
 const {username,password,email}   =req.body
// password hash
 bcrypt.genSalt(12,function(err,salt){
    bcrypt.hash(password,salt, async(err,hash)=>{
// try and catch
try{
    await usermodel.create({
username ,
password:hash,
email,

    })

    let token = jwt.sign({email:email},process.env.JWT_SECRET);
    res.cookie("token",token)
    res.status(201).send("created user")
}catch(error){
   console.error(error.message)
}
    }
    )
 })

}

const logout = (req, res) => {
    res.clearCookie("token");
    res.status(200).send("SuccessfullyLogged out ");
};

const louged= async(req,res)=>{
try{
 let user = await usermodel.findOne({email:req.body.email})
if(!user){console.log("Somethings went wrong")};

bcrypt.compare(req.body.password,user.password , function(err,result){
if(!result){console.log("Somethings went wrong")}

let token =jwt.sign({email:req.body.email},process.env.JWT_SECRET);
 res.cookie("token", token);

})
}catch (error) {
    res.status(500).send(error.message);
}
}

const uploadpic = async (req,res) => {
     const user=await usermodel.findOne({email:req.user.email})
     user.profile  =req.file.filename;
   await  user.save()
    res.status(201).send("done data")
}
module.exports= {createduser,logout,louged,uploadpic}