const mongoose =require("mongoose");

const UserSchema=new mongoose.Schema({
    username :{
        type : String ,
    },
    password:{
        type : String ,
    },
    email :{
        type : String ,
    }, 
    posts:[{
        type: mongoose.Schema.Types.ObjectId ,
        ref:"post"
    }],
    profile:{
        type:String ,
        default:"./dp.png"
    },
date:{
    type:  Date,
    default: Date.now,
},
})

module.exports = mongoose.model("user",UserSchema)