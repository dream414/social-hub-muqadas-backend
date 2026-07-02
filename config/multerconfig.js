const multer = require("multer") ;
const path   = require("path") ;
const crypto =require("crypto");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },

  filename: (req, file, cb) => {
   const filename= crypto.randomBytes(12,function(err,bytes){
    const fn = bytes.toString("hex")+path.extname(file.originalname)
      cb(null, fn);
   })
  
  },
});

const upload = multer({
  storage,
});

module.exports= upload;