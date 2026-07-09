const usermodel = require("../models/usermodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Create User
const createduser = (req, res) => {
  const { username, password, email } = req.body;

  bcrypt.genSalt(12, function (err, salt) {
    bcrypt.hash(password, salt, async function (err, hash) {
      try {
        await usermodel.create({
          username,
          password: hash,
          email,
        });

        const token = jwt.sign(
          { email: email },
          process.env.JWT_SECRET
        );

        res.cookie("token", token, {
          httpOnly: true,
        });

        res.status(201).json({
          message: "User Created Successfully",
        });

      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    });
  });
};

// Login
const louged = async (req, res) => {
  try {

    const user = await usermodel.findOne({
      email: req.body.email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    bcrypt.compare(
      req.body.password,
      user.password,
      function (err, result) {

        if (!result) {
          return res.status(400).json({
            message: "Invalid Password",
          });
        }

        const token = jwt.sign(
          { email: user.email },
          process.env.JWT_SECRET
        );

        res.cookie("token", token, {
          httpOnly: true,
        });

        res.status(200).json({
          message: "Login Successfully",
          user,
        });

      }
    );

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Logout
const logout = (req, res) => {
  res.clearCookie("token");
  res.json({
    message: "Logout Successfully",
  });
};

// Upload Profile Picture
const uploadpic = async (req, res) => {

  const user = await usermodel.findOne({
    email: req.user.email,
  });

  user.profile = req.file.filename;

  await user.save();

  res.json({
    message: "Profile Uploaded Successfully",
  });

};

// ************ NEW PROFILE API ************

const profile = async (req, res) => {

  try {

    const user = await usermodel
      .findOne({
        email: req.user.email,
      })
      .populate("posts");

    res.json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  createduser,
  louged,
  logout,
  uploadpic,
  profile,
};