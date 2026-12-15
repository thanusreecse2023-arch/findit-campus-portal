
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
      maxlength: 120,
    },

    category: {
      type: String,
      enum: [
        "Electronics",
        "Accessories",
        "Documents",
        "Bags",
        "Clothing",
        "Others",
      ],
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

    image: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Available", "Found", "Claim Pending", "Returned"],
      default: "Available",
    },

    contact: {
      type: String,
      trim: true,
      default: "",
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

itemSchema.index({
  name: "text",
  description: "text",
  location: "text",
});

module.exports = mongoose.model("Item", itemSchema);
