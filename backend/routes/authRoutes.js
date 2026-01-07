const express = require('express');
const app = express();
const router = express.Router();
const authController = require('../controller/authController');
const { isAuth , isLoggedIn} = require('../middleware/authMiddleware');



//? get request

router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.delete('/logout', authController.logoutUser); 
router.post('/isLoggedIn', isLoggedIn);




module.exports = router;