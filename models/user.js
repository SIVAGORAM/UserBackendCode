const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    userId: {
      type: String,
    },
    full_name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true
    },
    phone_number: {
      type: Number,
      required: true,
    },
    DOB: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return value < today; // Must be before today
        },
        message: "Date must be before today."
      }
    },
    gender: {
      type: String,
      required: [true, "Gender is required"],
      enum: {
        values: ["Male", "Female", "Other"],
        message: "Gender must be Male, Female, or Other"
      }
    },
    password: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          // Password must be at least 8 chars, contain uppercase, lowercase, number, special char
          return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value);
        },
        message: "Password must be at least 8 characters, include uppercase, lowercase, number, and special character"
      }
    },
    otp_verified: { type: Boolean, default: false },
    request_id: { type: String },
    createdAt: { type: Date, default: Date.now },
    status: { type: Boolean, default: false },

    // Store only after login
    tokens: { type: [String], default: [] },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate: {
        validator: function (v) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: props => `${props.value} is not a valid email address!`
      }
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
