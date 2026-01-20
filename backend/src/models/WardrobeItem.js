const mongoose = require("mongoose");

const wardrobeItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["shirt", "jeans", "pants", "shoes", "jacket"],
      required: true,
    },

    color: {
      type: String,
      required: true,
    },

    season: {
      type: String,
      enum: ["summer", "winter", "all"],
      default: "all",
    },

    occasion: {
      type: String,
      enum: ["casual", "formal", "party"],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("WardrobeItem", wardrobeItemSchema);
