const { cloudinary } = require("../config/cloudinary");
const userRepository = require("../repository/userRepository");
const User = require('../models/user');

const registration_sendOtp = async (body) => {
  return await userRepository.registration_sendOtp(body);
};

const registration_verifyOtp = async (body) => {
  return await userRepository.registration_verifyOtp(body);
};

const user_login = async (body) => {
  return await userRepository.user_login(body);
};

const user_logout = async (body) => {
  return await userRepository.user_logout(body);
};

const registration_resendOtp = async (body) => {
  return await userRepository.registration_resendOtp(body);
};

const forgotPassword_sendOtp = async (body) => {
  return await userRepository.forgotPassword_sendOtp(body);
};

const forgotPassword_verifyOtp = async (body) => {
  return await userRepository.forgotPassword_verifyOtp(body);
};

const forgotPassword_resendOtp = async (body) => {
  return await userRepository.forgotPassword_resendOtp(body);
};


const resetPassword = async (body) => {
  return await userRepository.resetPassword(body);
};

const uploadeProfileImage = async (userId, imageUrl) => {
  return await userRepository.uploadeProfileImage(userId, imageUrl);
};

const updateProfileImage = async (userId, imageUrl) => {
  const trimmedUserId = userId.trim();
  const updatedUser = await userRepository.uploadeProfileImage(
    trimmedUserId,
    imageUrl
  );
  return updatedUser;
};

const getAllUsers = async () => {
  return await userRepository.getAllUsers();
};

const getUserById = async (userId) => {
  return await userRepository.getUserById(userId);
};

const updateUserProfile = async (userId, updateData) => {
  return await userRepository.updateUserProfile(userId, updateData);
};

// Upload documents
const uploadDocuments = async (userId, files) => {
  const docs = files.map(file => ({
    public_id: file.filename || file.originalname.split('.')[0],
    url: file.path || file.secure_url,
    format: file.mimetype,
    fileName: file.originalname,
    size: file.size,
    uploadedAt: new Date(),
  }));
  // You may want to save docs to the user here, or return them
  return docs;
};

// Delete document
const deleteDocument = async (userId, public_id) => {
  // Remove from Cloudinary
  await cloudinary.uploader.destroy(`user_documents/${public_id}`, { resource_type: "raw" });

  // Remove from MongoDB
  const user = await userRepository.removeDocument(userId, public_id);
  return user;
};

// Update document
const updateDocument = async (userId, public_id, file) => {
  // Delete old doc from Cloudinary
  await cloudinary.uploader.destroy(`user_documents/${public_id}`, { resource_type: "raw" });

  // Prepare new doc
  const newDoc = {
    public_id: file.filename || file.originalname.split('.')[0],
    url: file.path || file.secure_url,
    format: file.mimetype,
    fileName: file.originalname,
    size: file.size,
    uploadedAt: new Date()
  };

  // Update MongoDB
  const user = await userRepository.updateDocument(userId, public_id, newDoc);
  return newDoc;
};



// Get
const getDocuments = async (userId) => {
  return await userRepository.getUserDocuments(userId);
};

module.exports = {
  registration_sendOtp,
  registration_verifyOtp,
  user_login,
  user_logout,
  registration_resendOtp,
  forgotPassword_sendOtp,
  forgotPassword_verifyOtp,
  forgotPassword_resendOtp,
  resetPassword,
  uploadeProfileImage,
  updateProfileImage,
  getAllUsers,
  getUserById,
  updateUserProfile,
  uploadDocuments,
  updateDocument,
  deleteDocument,
  getDocuments,
};
