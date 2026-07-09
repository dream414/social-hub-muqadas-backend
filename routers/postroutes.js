const {postcreate,postdelete,postedit,postlikes,post,allpost}= require('../controllers/postcontroller');
const express = require("express")
const router = express.Router();
const auth = require("../middleware/auth");


router.post("/postcreated",auth ,  postcreate);
router.delete("/deletepost/:id",auth , postdelete);
router.put("/editpost/:id", auth , postedit);
router.put("/Likepost/:id", auth , postlikes);
router.get("/post/:id",post);
router.get("/showallposts",allpost);

module.exports =router