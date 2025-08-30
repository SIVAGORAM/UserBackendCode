const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    userId: { type: String },

    full_name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters long"],
    },

    phone_number: {
      type: String,
      required: [true, "Phone number is required"],
      validate: {
        validator: function (v) {
          // Accepts either +91xxxxxxxxxx OR 10-digit Indian numbers
          return /^(\+91[6-9]\d{9}|[6-9]\d{9})$/.test(v);
        },
        message: (props) => `${props.value} is not a valid phone number!`,
      },
    },

    DOB: {
      type: Date,
      required: [true, "Date of Birth is required"],
      validate: {
        validator: function (value) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return value < today;
        },
        message: "Date of Birth must be before today.",
      },
    },

    gender: {
      type: String,
      required: [true, "Gender is required"],
      enum: {
        values: ["male", "female", "intersex", "other"],
        message: "Gender must be Male, Female, Intersex, or Other",
      },
      set: (v) => v.toLowerCase(), // convert input to lowercase
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      validate: {
        validator: function (value) {
          return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
            value
          );
        },
        message:
          "Password must be at least 8 characters, include uppercase, lowercase, number, and special character",
      },
    },

    // Optional fields for later update
    profileImage: {
      cloudinaryUrl: { type: String },
      localPath: { type: String },
    },
    aadhaar_number: {
      type: String,
      required: false,
      unique: false,
      validate: {
        validator: function (v) {
          if (!v) return true;
          return /^\d{12}$/.test(v);
        },
        message: (props) => `${props.value} is not a valid Aadhaar number!`,
      },
    },
    address: { type: String, required: false, trim: true, minlength: 10 },
    language_preferred: { type: String, required: false, trim: true },
    height: { type: Number, min: 30, max: 300 },
    weight: { type: Number, min: 2, max: 500 },
    health_conditions: { type: [String], default: [] },
    otp_verified: { type: Boolean, default: false },
    request_id: { type: String },
    status: { type: Boolean, default: false },
    tokens: { type: [String], default: [] },
    email: {
      type: String,
      required: false,
      unique: false,
      trim: true,
      validate: {
        validator: function (v) {
          if (!v) return true;
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email address!`,
      },
    },

    // ✅ Added new section for multiple uploaded files
    documents: [
    {
      public_id: { type: String },
      url: { type: String },
      format: { type: String },
      fileName: { type: String },
      size: { type: Number },
      uploadedAt: { type: Date, default: Date.now },
    },
  ],
  },
  { timestamps: true } // automatically adds createdAt & updatedAt
);

module.exports = mongoose.model("User", userSchema);
