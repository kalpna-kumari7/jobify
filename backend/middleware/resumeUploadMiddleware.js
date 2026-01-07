const multer = require('multer');
const path = require('path');

// Storage configuration
const resumeStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');  // folder to save resumes
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    let newName = `resume_${Date.now()}${ext}`; 
    cb(null, newName);
  }
});

// const upload = multer({ storage });


// Profile Storage
const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/profile/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `profile_${Date.now()}${ext}`);
  }
});

module.exports = {
  upload: multer({ storage: resumeStorage }),
  uploadProfile: multer({ storage: profileStorage })
};


