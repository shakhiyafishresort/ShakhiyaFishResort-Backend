const Room = require("../models/roomNumberModel");

/* ================= CREATE ROOM ================= */
const createRoom = async (req, res) => {
  try {

    const {
      roomNumber,
      roomType,
    } = req.body;

    if (!roomNumber || !roomType) {

      return res.status(400).json({
        success: false,
        message:
          "Room number and room type are required",
      });

    }

    // CHECK DUPLICATE ROOM
    const existingRoom =
      await Room.findOne({
        roomNumber,
      });

    if (existingRoom) {

      return res.status(400).json({
        success: false,
        message:
          "Room number already exists",
      });

    }

    const room = await Room.create({
      roomNumber,
      roomType,

      // ONLY AVAILABLE / MAINTENANCE
      status: "available",
    });

    const populatedRoom =
      await Room.findById(room._id)
        .populate("roomType");

    return res.status(201).json({
      success: true,
      room: populatedRoom,
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

/* ================= GET ALL ROOMS ================= */
const getAllRooms = async (req, res) => {
  try {

    const rooms = await Room.find()
      .populate("roomType")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      rooms,
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

/* ================= GET ROOMS BY TYPE ================= */
const getRoomsByType = async (req, res) => {
  try {

    const rooms = await Room.find({
      roomType: req.params.typeId,
    }).populate("roomType");

    return res.status(200).json({
      success: true,
      rooms,
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

/* ================= UPDATE ROOM STATUS ================= */
const updateRoomStatus = async (req, res) => {
  try {

    // REMOVE BOOKED
    const allowedStatus = [
      "available",
      "maintenance",
    ];

    const { status } = req.body;

    if (
      !allowedStatus.includes(status)
    ) {

      return res.status(400).json({
        success: false,
        message:
          "Invalid status value",
      });

    }

    const room =
      await Room.findByIdAndUpdate(
        req.params.id,
        {
          status,
        },
        {
          new: true,
        }
      ).populate("roomType");

    if (!room) {

      return res.status(404).json({
        success: false,
        message: "Room not found",
      });

    }

    return res.status(200).json({
      success: true,
      room,
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

/* ================= DELETE ROOM ================= */
const deleteRoom = async (req, res) => {
  try {

    const room =
      await Room.findByIdAndDelete(
        req.params.id
      );

    if (!room) {

      return res.status(404).json({
        success: false,
        message: "Room not found",
      });

    }

    return res.status(200).json({
      success: true,
      message:
        "Room deleted successfully",
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

module.exports = {
  createRoom,
  getAllRooms,
  getRoomsByType,
  updateRoomStatus,
  deleteRoom,
};