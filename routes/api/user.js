const express = require("express");
const router = express.Router();
const userController = require("../../controllers/userController");
const { upload } = require("../../config/cloudinary"); // Use Cloudinary multer

// --- Registration ---
router.post("/registration/send-otp", userController.registration_sendOtp);
router.post("/registration/verify-otp", userController.registration_verifyOtp);
router.post("/registration/resend-otp", userController.registration_resendOtp);

// --- Login / Logout ---
router.post("/login", userController.user_login);
router.post("/logout", userController.user_logout);

// --- Forgot Password ---
router.post("/forgot-password/send-otp", userController.forgotPassword_sendOtp);
router.post(
  "/forgot-password/verify-otp",
  userController.forgotPassword_verifyOtp
);
router.post("/forgot-password/resend-otp", userController.forgotPassword_resendOtp);

router.post("/reset-password", userController.resetPassword);

// --- Profile Image Upload ---
router.post(
  "/upload-profile-image/:id",
  upload.single("profileImage"), // Key must match Postman
  userController.uploadProfileImage
);

// --- Profile Image Update ---
router.put(
  "/update-profile-image/:id",
  upload.single("profileImage"), // key must match form-data key in Postman
  userController.updateProfileImage
);

// --- Get Profile Image ---
router.get("/get-profile-image/:id", userController.updateProfileImage);

// --- User APIs ---
router.get("/", userController.getAllUsers); // Get all users
router.get("/:id", userController.getUserById); // Get user by ID
router.put("/:id", userController.updateUserProfile); // Update user (except name & phone)


// Upload multiple documents
router.post("/:userId/documents", upload.array("documents", 10), userController.uploadDocuments);


// Update Document
router.put("/users/:userId/documents/:docId", userController.updateDocument);

// Delete Document
router.delete("/users/:userId/documents/:docId", userController.deleteDocument);

// Get all documents for a user
router.get("/:userId/documents", userController.getDocuments);




module.exports = router;
