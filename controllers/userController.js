const userService = require('../services/userServices');

exports.registration_sendOtp = async (req, res) => {
  const response = await userService.registration_sendOtp(req.body);
  res.status(200).send(response);
};

exports.registration_verifyOtp = async (req, res) => {
  const response = await userService.registration_verifyOtp(req.body);
  res.status(200).send(response);
};

exports.user_login = async (req, res) => {
  const response = await userService.user_login(req.body);
  res.status(200).send(response);
};

exports.user_logout = async (req, res) => {
  const response = await userService.user_logout(req.body);
  res.status(200).send(response);
};

exports.registration_resendOtp = async (req, res) => {
  const response = await userService.registration_resendOtp(req.body);
  res.status(200).send(response);
};

exports.forgotPassword_sendOtp = async (req, res) => {
  const response = await userService.forgotPassword_sendOtp(req.body);
  res.status(200).send(response);
};

exports.forgotPassword_verifyOtp = async (req, res) => {
  const response = await userService.forgotPassword_verifyOtp(req.body);
  res.status(200).send(response);
};

exports.resetPassword = async (req, res) => {
  const response = await userService.resetPassword(req.body);
  res.status(200).send(response);
};

