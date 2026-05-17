const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
    },

    shortDescription: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    featuredImage: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      default: "Resort",
    },

    tags: [String],

    hashtags: [String],

    metaTitle: String,

    metaDescription: String,

    keywords: [String],

    author: {
      type: String,
      default: "Admin",
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
    },

    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Blog", blogSchema);