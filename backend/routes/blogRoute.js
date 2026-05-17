const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  createBlog,
  getBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

/* ================= ROUTES ================= */

/* CREATE BLOG */
router.post(
  "/",
  upload.single("featuredImage"),
  createBlog
);

/* GET ALL BLOGS */
router.get("/", getBlogs);

/* GET SINGLE BLOG */
router.get("/:slug", getSingleBlog);

/* UPDATE BLOG */
router.put(
  "/:id",
  upload.single("featuredImage"),
  updateBlog
);

/* DELETE BLOG */
router.delete("/:id", deleteBlog);

module.exports = router;