const postmodel = require("../models/postmodel");
const usermodel = require("../models/usermodel");

// Create Post
const postcreate = async (req, res) => {
  try {
    const { content } = req.body;

    const user = await usermodel.findOne({
      email: req.user.email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const post = await postmodel.create({
      content,
      users: user._id,
    });

    user.posts.push(post._id);
    await user.save();

    res.status(201).json({
      message: "Post Created Successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Post
const postdelete = async (req, res) => {
  try {
    const deletedpost = await postmodel.findById(req.params.id);

    if (!deletedpost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    await usermodel.findByIdAndUpdate(
      deletedpost.users,
      {
        $pull: {
          posts: deletedpost._id,
        },
      }
    );

    await postmodel.findByIdAndDelete(req.params.id);

    res.json({
      message: "Post Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Edit Post
const postedit = async (req, res) => {
  try {
    const { content } = req.body;

    const updatedPost = await postmodel.findByIdAndUpdate(
      req.params.id,
      {
        content,
      },
      {
        returnDocument: "after",
      }
    );

    if (!updatedPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Like / Unlike Post
const postlikes = async (req, res) => {
  try {
    const post = await postmodel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const user = await usermodel.findOne({
      email: req.user.email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const alreadyLiked = post.likes.some(
      (id) => id.toString() === user._id.toString()
    );

    if (alreadyLiked) {
      post.likes.pull(user._id);
    } else {
      post.likes.push(user._id);
    }

    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Single Post
const post = async (req, res) => {
  try {
    const postData = await postmodel
      .findById(req.params.id)
      .populate("users");

    if (!postData) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.json(postData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// All Posts
const allpost = async (req, res) => {
  try {
    const postsData = await postmodel
      .find()
      .populate("users")
      .sort({ _id: -1 });

    res.json(postsData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  postcreate,
  postdelete,
  postedit,
  postlikes,
  post,
  allpost,
};