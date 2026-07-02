const postmodel = require("../models/postmodel");
  const usermodel = require("../models/usermodel")

const postcreate=async (req,res) => {
 const {content} =req.body 
const user =await usermodel.findOne({email:req.user.email})
   const post =  await postmodel.create({
        content ,
        users : user._id,
    })
     user.posts.push(post._id)
  await  user.save()
  res.status(201).json({
    message: "Post created successfully",
    post,
});
}



const postdelete =async (req,res) => {
    const deletedpost = await postmodel.findByIdAndDelete(req.params.id);
    await usermodel.findByIdAndUpdate(
        deletedpost.users,{$pull:{posts:deletedpost._id}}
    )
 res.json({
        message: "Post Deleted Successfully"
    });
}

const postedit= async(req,res)=>{
    const {content}=req.body;
 const updatedPost=   await postmodel.findByIdAndUpdate(req.params.id,
        {content},
      {new:true}
    )
    res.json(updatedPost);
}

const postlikes=async (req,res) => {
    const post= await postmodel.findById(req.params.id).populate("users");
  if( post.likes.indexOf(req.user.id) === -1) {
    post.likes.push(req.user.id)
 await post.save()
res.json(post);}
    else{
        post.likes.splice(post.likes.indexOf(req.user.id ), 1)
    }
    
}

const post  =  async(req,res)=>{
const postData = await postmodel.findOne({_id:req.params.id})
  res.status(200).json(postData);
}

const   allpost  =  async(req,res)=>{
const postsData = await postmodel.find()
  res.status(200).json(postsData);
}

module.exports={postcreate,postdelete,postedit,postlikes,post,allpost}