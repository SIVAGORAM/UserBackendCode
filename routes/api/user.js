const express = require('express');
const router = express.Router();
const userController = require('../../controllers/userController');
// const dashboardController = require('../../controllers/dashboardController');

router.post('/registration_sendOtp', userController.registration_sendOtp);
router.post('/registration_verifyOtp', userController.registration_verifyOtp);
router.post('/user_login', userController.user_login);
router.post('/user_logout', userController.user_logout);
router.post('/registration_resendOtp', userController.registration_resendOtp);
router.post('/forgotPassword_sendOtp', userController.forgotPassword_sendOtp);
router.post('/forgotPassword_verifyOtp', userController.forgotPassword_verifyOtp);
router.post('/resetPassword', userController.resetPassword);



module.exports = router;
