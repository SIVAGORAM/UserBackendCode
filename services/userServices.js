const userRepository = require('../repository/userRepository');

exports.registration_sendOtp = async (body) => {
  return await userRepository.registration_sendOtp(body);
};

exports.registration_verifyOtp = async (body) => {
  return await userRepository.registration_verifyOtp(body);
};

exports.user_login = async (body) => {
  return await userRepository.user_login(body);
};

exports.user_logout = async (body) => {
  return await userRepository.user_logout(body);
};

exports.registration_resendOtp = async (body) => {
  return await userRepository.registration_resendOtp(body);
};

exports.forgotPassword_sendOtp = async (body) => {
  return await userRepository.forgotPassword_sendOtp(body);
};

exports.forgotPassword_verifyOtp = async (body) => {
  return await userRepository.forgotPassword_verifyOtp(body);
};

exports.resetPassword = async (body) => {
  return await userRepository.resetPassword(body);
};

