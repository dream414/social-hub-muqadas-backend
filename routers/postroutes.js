const {postcreate,postdelete,postedit,postlikes,post,allpost}= require('../controllers/postcontroller');
const express = require("express")
const router = express.Router();

router.post("/postcreated",  postcreate);
router.delete("/deletepost/:id",postdelete);
router.put("/editpost/:id",postedit);
router.put("/Likepost/:id",postlikes);
router.get("/post/:id",post);
router.get("/showallposts",allpost);

module.exports =router