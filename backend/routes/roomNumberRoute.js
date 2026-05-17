const express = require("express");
const router = express.Router();

const {
  createRoom,
  getAllRooms,
  getRoomsByType,
  updateRoomStatus,
  deleteRoom,
} = require("../controllers/roomNumberController");

router.post("/", createRoom);
router.get("/", getAllRooms);
router.get("/:typeId", getRoomsByType);
router.put("/:id", updateRoomStatus);
router.delete("/:id", deleteRoom);

module.exports = router;