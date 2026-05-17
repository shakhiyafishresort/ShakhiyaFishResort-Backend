const RoomType = require("../models/roomTypeModel");

/* ================= CREATE ROOM TYPE ================= */
const createRoomType = async (req, res) => {

  try {

    const {
      name,
      description,
      price,
      adults,
      children,
    } = req.body;

    const image = req.file
      ? `/uploads/${req.file.filename}`
      : "";

    const room = await RoomType.create({
      name,
      description,
      image,
      price,
      adults,
      children,
    });

    res.status(201).json(room);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

/* ================= GET ALL ROOM TYPES ================= */
const getRoomTypes = async (req, res) => {

  try {

    const rooms = await RoomType.find();

    res.json(rooms);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

/* ================= DELETE ROOM TYPE ================= */
const deleteRoomType = async (req, res) => {

  try {

    const room = await RoomType.findById(
      req.params.id
    );

    if (!room) {

      return res.status(404).json({
        message: "Room Type Not Found",
      });
    }

    await room.deleteOne();

    res.json({
      message: "Room Type Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

/* ================= UPDATE ROOM TYPE ================= */
const updateRoomType = async (req, res) => {

  try {

    const room = await RoomType.findById(
      req.params.id
    );

    if (!room) {

      return res.status(404).json({
        message: "Room Type Not Found",
      });
    }

    room.name =
      req.body.name || room.name;

    room.description =
      req.body.description ||
      room.description;

    room.price =
      req.body.price || room.price;

    room.adults =
      req.body.adults || room.adults;

    room.children =
      req.body.children || room.children;

    if (req.file) {

      room.image =
        `/uploads/${req.file.filename}`;
    }

    const updatedRoom =
      await room.save();

    res.json(updatedRoom);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};
/* SINGLE */
const getRoomTypeById = async (req, res) => {
  try {
    const room = await RoomType.findById(req.params.id);
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRoomType,
  getRoomTypes,
  deleteRoomType,
  updateRoomType,
  getRoomTypeById,
};