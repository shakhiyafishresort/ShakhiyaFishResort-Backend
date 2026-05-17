const Blog = require("../models/blogModel");

/* ================= CREATE BLOG ================= */

const createBlog = async (req, res) => {
  try {
    const {
      title,
      shortDescription,
      description,
      category,
      tags,
      hashtags,
      metaTitle,
      metaDescription,
      keywords,
      author,
      status,
    } = req.body;

    if (!title || !description || !shortDescription) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    /* IMAGE */

    let featuredImage = "";

    if (req.file) {
      featuredImage = `/uploads/${req.file.filename}`;
    }

    /* SLUG */

    const slug = title
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");

    /* CREATE BLOG */

    const blog = await Blog.create({
      title,
      slug,
      shortDescription,
      description,
      featuredImage,
      category,

      tags: tags
        ? tags.split(",").map((tag) => tag.trim())
        : [],

      hashtags: hashtags
        ? hashtags.split(",").map((tag) => tag.trim())
        : [],

      keywords: keywords
        ? keywords.split(",").map((key) => key.trim())
        : [],

      metaTitle,
      metaDescription,
      author,
      status,
    });

    res.status(201).json(blog);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ================= GET ALL BLOGS ================= */

const getBlogs = async (req, res) => {
  try {

    const blogs = await Blog.find()
      .sort({ createdAt: -1 });

    res.json(blogs);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/* ================= GET SINGLE BLOG ================= */

const getSingleBlog = async (req, res) => {
  try {

    const blog = await Blog.findOne({
      slug: req.params.slug,
    });

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    /* INCREASE VIEW */

    blog.views += 1;

    await blog.save();

    res.json(blog);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/* ================= UPDATE BLOG ================= */

const updateBlog = async (req, res) => {
  try {

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const {
      title,
      shortDescription,
      description,
      category,
      tags,
      hashtags,
      metaTitle,
      metaDescription,
      keywords,
      author,
      status,
    } = req.body;

    /* IMAGE */

    let featuredImage = blog.featuredImage;

    if (req.file) {
      featuredImage = `/uploads/${req.file.filename}`;
    }

    /* SLUG */

    const slug = title
      ? title
          .toLowerCase()
          .replace(/ /g, "-")
          .replace(/[^\w-]+/g, "")
      : blog.slug;

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        title,
        slug,
        shortDescription,
        description,
        featuredImage,
        category,

        tags: tags
          ? tags.split(",").map((tag) => tag.trim())
          : blog.tags,

        hashtags: hashtags
          ? hashtags.split(",").map((tag) => tag.trim())
          : blog.hashtags,

        keywords: keywords
          ? keywords.split(",").map((key) => key.trim())
          : blog.keywords,

        metaTitle,
        metaDescription,
        author,
        status,
      },
      { new: true }
    );

    res.json(updatedBlog);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/* ================= DELETE BLOG ================= */

const deleteBlog = async (req, res) => {
  try {

    const blog = await Blog.findByIdAndDelete(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json({
      message: "Blog deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  createBlog,
  getBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
};