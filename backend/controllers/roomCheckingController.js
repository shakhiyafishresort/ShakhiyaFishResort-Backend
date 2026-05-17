const Booking = require("../models/bookingModel");
const Room = require("../models/roomNumberModel");
const RoomType = require("../models/roomTypeModel");

const checkAvailability = async (req, res) => {
  try {
    const { checkIn, checkOut } = req.body;

    // FIND OVERLAPPING BOOKINGS
    const bookedRooms = await Booking.find({
      status: { $ne: "cancelled" },

      $or: [
        {
          checkIn: { $lt: new Date(checkOut) },
          checkOut: { $gt: new Date(checkIn) },
        },
      ],
    });

    // GET BOOKED ROOM IDS
    const bookedRoomIds = bookedRooms.map(
      (booking) => booking.room
    );

    // FIND AVAILABLE ROOMS
    const availableRooms = await Room.find({
      _id: { $nin: bookedRoomIds },

      status: { $ne: "maintenance" },
    }).populate("roomType");

    // GROUP BY ROOM TYPE
    const groupedRooms = [];

    availableRooms.forEach((room) => {
      const existing = groupedRooms.find(
        (r) =>
          r.roomType._id.toString() ===
          room.roomType._id.toString()
      );

      if (existing) {
        existing.rooms.push(room);
      } else {
        groupedRooms.push({
          roomType: room.roomType,
          rooms: [room],
        });
      }
    });

    res.status(200).json({
      success: true,
      availableRooms: groupedRooms,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  checkAvailability,
};