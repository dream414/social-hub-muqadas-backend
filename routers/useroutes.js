const {
  createduser,
  logout,
  louged,
  uploadpic,
  profile,
} = require("../controllers/usercontroller");
const   express = require('express');
const router =  express.Router() ;
const upload = require("../config/multerconfig");
const auth = require("../middleware/auth");


router.post("/createuser",createduser)
router.get("/logoutuser",logout)
router.post("/loginuser",louged)
router.get("/profile", auth, profile);
router.post("/upload",auth,upload.single('profile'),uploadpic)

module.exports = router;