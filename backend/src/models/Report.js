const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Lost item name is required"],
      trim: true,
      maxlength: 120,
    },

    name: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    category: {
      type: String,
      default: "Others",
    },

    location: {
      type: String,
      trim: true,
      default: "",
    },

    date: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    status: {
      type: String,
      enum: ["New", "In Progress", "Reviewing", "Resolved", "Closed"],
      default: "New",
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Report", reportSchema);