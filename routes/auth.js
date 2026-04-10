const express = require('express');

const router = express.Router();

const authController = require('../controllers/auth');

router.post('/login', authController.login);

router.post('/register', authController.register);

router.post('/forgot-password', authController.forgotPassword);

router.post('/verify-otp', authController.verifyPasswordResetOTP);

router.post('/reset-password', authController.resetPassword);

module.exports = router;