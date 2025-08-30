const userServices = require("../services/userServices");
const { cloudinary } = require("../config/cloudinary");

const User = require("../models/user");

// --- Registration ---
exports.registration_sendOtp = async (req, res) => {
  const response = await userServices.registration_sendOtp(req.body);
  res.status(200).send(response);
};

exports.registration_verifyOtp = async (req, res) => {
  const response = await userServices.registration_verifyOtp(req.body);
  res.status(200).send(response);
};

// --- Login / Logout ---
exports.user_login = async (req, res) => {
  const response = await userServices.user_login(req.body);
  res.status(200).send(response);
};

exports.user_logout = async (req, res) => {
  const response = await userServices.user_logout(req.body);
  res.status(200).send(response);
};

// --- Resend OTP ---
exports.registration_resendOtp = async (req, res) => {
  const response = await userServices.registration_resendOtp(req.body);
  res.status(200).send(response);
};

// --- Forgot Password ---
exports.forgotPassword_sendOtp = async (req, res) => {
  const response = await userServices.forgotPassword_sendOtp(req.body);
  res.status(200).send(response);
};

exports.forgotPassword_verifyOtp = async (req, res) => {
  const response = await userServices.forgotPassword_verifyOtp(req.body);
  res.status(200).send(response);
};

// --- Forgot Password - Resend OTP ---
exports.forgotPassword_resendOtp = async (req, res) => {
  const response = await userServices.forgotPassword_resendOtp(req.body);
  res.status(200).send(response);
};


exports.resetPassword = async (req, res) => {
  const response = await userServices.resetPassword(req.body);
  res.status(200).send(response);
};

// --- Upload Profile Image ---
exports.uploadProfileImage = async (req, res) => {
  try {
    const userId = req.params.id.trim(); // <-- trim here
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Cloudinary already uploaded the image & gives us the URL
    const imageUrl = req.file.path;

    // Save URL to user
    const user = await userServices.uploadeProfileImage(userId, imageUrl);

    res.status(200).json({
      message: "Profile image uploaded successfully",
      imageUrl,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


exports.updateProfileImage = async (req, res) => {
  try {
    const userId = req.params.id.trim();

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'profile_images',
      overwrite: true,
    });

    const imageUrl = result.secure_url;

    // Update user profileImage in DB
    const updatedUser = await userServices.updateProfileImage(userId, imageUrl);

    res.status(200).json({
      message: 'Profile image updated successfully',
      imageUrl,
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userServices.getAllUsers();
    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get a particular user
exports.getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await userServices.getUserById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update a particular user (except full_name and phone_number)
exports.updateUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const updateData = { ...req.body };

    // Remove restricted fields
    delete updateData.full_name;
    delete updateData.phone_number;

    const updatedUser = await userServices.updateUserProfile(userId, updateData);
    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "User profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// Upload multiple documents
exports.uploadDocuments = async (req, res) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const uploadedDocs = req.files.map(file => ({
      public_id: file.filename || file.originalname.split('.')[0],
      url: file.path || file.secure_url, // Cloudinary URL
      format: file.mimetype,
      fileName: file.originalname,
      size: file.size,
      uploadedAt: new Date()
    }));

    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      { $push: { documents: { $each: uploadedDocs } } },
      { new: true }
    );

    res.status(200).json({
      message: "Documents uploaded successfully",
      documents: uploadedDocs
    });
  } catch (error) {
    console.error("Error uploading documents:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update (replace) document
exports.updateDocument = async (req, res) => {
  try {
    const { userId, publicId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const updatedUser = await userService.updateDocument(userId, publicId, req.file);
    res.status(200).json({ message: "Document updated successfully", user: updatedUser });
  } catch (err) {
    if (err.message === "User not found" || err.message === "Document not found") {
      return res.status(404).json({ message: err.message });
    }
    res.status(500).json({ message: "Error updating document", error: err.message });
  }
};

// Delete a document
exports.deleteDocument = async (req, res) => {
  try {
    const { userId, publicId } = req.params;

    const result = await userService.deleteDocument(userId, publicId);
    res.status(200).json({ message: "Document deleted successfully", user: result });
  } catch (error) {
    if (error.message === "User not found" || error.message === "Document not found") {
      return res.status(404).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};



// Get all documents for a user
exports.getDocuments = async (req, res) => {
  try {
    const userId = req.params.userId;
    const docs = await userServices.getDocuments(userId);
    res.status(200).json({ documents: docs });
  } catch (err) {
    res.status(500).json({ message: "Error fetching documents", error: err.message });
  }
};

// Upload multiple documents
exports.uploadDocuments = async (req, res) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const uploadedDocs = req.files.map(file => ({
      public_id: file.filename || file.originalname.split('.')[0],
      url: file.path || file.secure_url, // Cloudinary URL
      format: file.mimetype,
      fileName: file.originalname,
      size: file.size,
      uploadedAt: new Date()
    }));

    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      { $push: { documents: { $each: uploadedDocs } } },
      { new: true }
    );

    res.status(200).json({
      message: "Documents uploaded successfully",
      documents: uploadedDocs
    });
  } catch (error) {
    console.error("Error uploading documents:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete a document
exports.deleteDocument = async (req, res) => {
  try {
    const { userId, docId } = req.params;
    const response = await userService.deleteDocument(userId, docId);
    if (!response) {
      return res.status(404).json({ message: "Document not found" });
    }
    res.status(200).json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting document", error: error.message });
  }
};

// Update (replace) a document

exports.updateDocument = async (req, res) => {
  try {
    const { userId, docId } = req.params;
    const response = await userService.updateDocument(userId, docId, req.file);
    if (!response) {
      return res.status(404).json({ message: "Document not found" });
    }
    res.status(200).json({ message: "Document updated successfully", response });
  } catch (error) {
    res.status(500).json({ message: "Error updating document", error: error.message });
  }
};

