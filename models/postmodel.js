const mongoose =require("mongoose");

const PostSchema=new mongoose.Schema({
   
   content :{
        type : String ,
    }, 
   likes:[{
        type: mongoose.Schema.Types.ObjectId ,
        ref:"user"
    }],
users:{
   type: mongoose.Schema.Types.ObjectId ,
        ref:"user"
},


})

module.exports = mongoose.model("post",PostSchema)