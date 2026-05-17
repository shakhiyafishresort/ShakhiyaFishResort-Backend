const Booking = require("../models/bookingModel");
const Room = require("../models/roomNumberModel");
const RoomType = require("../models/roomTypeModel");

const getDashboardData = async (req, res) => {
  try {

    /* ================= COUNTS ================= */

    const totalBookings =
      await Booking.countDocuments();

    const pendingBookings =
      await Booking.countDocuments({
        status: "pending",
      });

    const confirmedBookings =
      await Booking.countDocuments({
        status: "confirmed",
      });

    const totalRooms =
      await Room.countDocuments();

    const availableRooms =
      await Room.countDocuments({
        status: "available",
      });

    const maintenanceRooms =
      await Room.countDocuments({
        status: "maintenance",
      });

    const totalRoomTypes =
      await RoomType.countDocuments();

    /* ================= REVENUE ================= */

    const revenueData =
      await Booking.aggregate([
        {
          $match: {
            status: "confirmed",
          },
        },
        {
          $group: {
            _id: null,
            totalRevenue: {
              $sum: "$totalPrice",
            },
          },
        },
      ]);

    const totalRevenue =
      revenueData.length > 0
        ? revenueData[0].totalRevenue
        : 0;

    /* ================= RECENT BOOKINGS ================= */

    const recentBookings =
      await Booking.find()
        .populate("roomType")
        .sort({ createdAt: -1 })
        .limit(5);

    res.status(200).json({
      success: true,

      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,

        totalRooms,
        availableRooms,
        maintenanceRooms,

        totalRoomTypes,

        totalRevenue,
      },

      recentBookings,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  getDashboardData,
};