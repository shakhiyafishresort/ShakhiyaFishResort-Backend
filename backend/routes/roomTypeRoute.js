const express = require("express");

const router = express.Router();

const {
  createRoomType,
  getRoomTypes,
getRoomTypeById,
  updateRoomType,
  deleteRoomType,
} = require("../controllers/roomTypeController");

/* ================= MULTER ================= */
const upload = require("../middleware/uploadMiddleware");

/* ================= CREATE (WITH IMAGE) ================= */
router.post(
  "/",
  upload.single("image"),
  createRoomType
);

/* ================= GET ALL ================= */
router.get("/", getRoomTypes);

/* ================= GET SINGLE ================= */
router.get("/:id", getRoomTypeById);

/* ================= UPDATE (WITH IMAGE OPTIONAL) ================= */
router.put(
  "/:id",
  upload.single("image"),
  updateRoomType
);

/* ================= DELETE ================= */
router.delete("/:id", deleteRoomType);

module.exports = router;