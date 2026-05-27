const AllBooking =
  require("../models/bookingModel");

const Room =
  require("../models/roomNumberModel");

const sendEmail =
  require("../utils/sendEmail");

/* =========================================================
   CREATE BOOKING
========================================================= */
const createBooking = async (req, res) => {

  try {

    const {
      roomType,
      fullName,
      email,
      phone,
      checkIn,
      checkOut,
      specialRequest,
      totalPrice,
    } = req.body;

    /* =====================================================
       FIND AVAILABLE ROOMS
    ===================================================== */

    const rooms = await Room.find({

      roomType,

      status: {
        $ne: "maintenance",
      },
    });

    if (!rooms.length) {

      return res.status(400).json({

        success: false,

        message:
          "No rooms found",
      });
    }

    let availableRoom = null;

    /* =====================================================
       CHECK ROOM AVAILABILITY
    ===================================================== */

    for (const room of rooms) {

      const existingBooking =
        await AllBooking.findOne({

          room: room._id,

          status: {
            $ne: "cancelled",
          },

          $or: [
            {
              checkIn: {
                $lt:
                  new Date(checkOut),
              },

              checkOut: {
                $gt:
                  new Date(checkIn),
              },
            },
          ],
        });

      /* ROOM AVAILABLE */
      if (!existingBooking) {

        availableRoom = room;

        break;
      }
    }

    if (!availableRoom) {

      return res.status(400).json({

        success: false,

        message:
          "No rooms available for selected dates",
      });
    }

    /* =====================================================
       CREATE BOOKING
    ===================================================== */

    const booking =
      await AllBooking.create({

        roomType,

        room:
          availableRoom._id,

        fullName,
        email,
        phone,

        checkIn,
        checkOut,

        specialRequest,
        totalPrice,

        status: "pending",
      });

    /* =====================================================
       POPULATE BOOKING
    ===================================================== */

    const populatedBooking =
      await AllBooking.findById(
        booking._id
      )
        .populate("roomType")
        .populate("room");

    /* =====================================================
       SEND EMAIL TO CUSTOMER
    ===================================================== */

    await sendEmail({

      to: email,

      subject:
        "Booking Confirmation - Shakhiya Fish Resort",

      html: `

      <div style="font-family:sans-serif;padding:20px;">

        <h2 style="color:#c89b3c;">
          Booking Confirmed
        </h2>

        <p>
          Hello ${fullName},
        </p>

        <p>
          Your booking has been received successfully.
        </p>

        <h3>
          Booking Details
        </h3>

        <p>
          <b>Room Type:</b>
          ${populatedBooking.roomType.name}
        </p>

        <p>
          <b>Room Number:</b>
          ${populatedBooking.room.roomNumber}
        </p>

        <p>
          <b>Check In:</b>
          ${new Date(checkIn).toDateString()}
        </p>

        <p>
          <b>Check Out:</b>
          ${new Date(checkOut).toDateString()}
        </p>

        <p>
          <b>Total Price:</b>
          Rs. ${totalPrice}
        </p>

        <br />

        <p>
          Thank you for choosing
          Shakhiya Fish Resort ❤️
        </p>

      </div>
      `,
    });

    /* =====================================================
       SEND EMAIL TO ADMIN
    ===================================================== */

    await sendEmail({

      to:
        "shakhiyafishresort@gmail.com",

      subject:
        "New Room Booking Received",

      html: `

      <div style="font-family:sans-serif;padding:20px;">

        <h2 style="color:#111827;">
          New Booking Received
        </h2>

        <p>
          <b>Name:</b>
          ${fullName}
        </p>

        <p>
          <b>Email:</b>
          ${email}
        </p>

        <p>
          <b>Phone:</b>
          ${phone}
        </p>

        <p>
          <b>Room Type:</b>
          ${populatedBooking.roomType.name}
        </p>

        <p>
          <b>Room Number:</b>
          ${populatedBooking.room.roomNumber}
        </p>

        <p>
          <b>Check In:</b>
          ${new Date(checkIn).toDateString()}
        </p>

        <p>
          <b>Check Out:</b>
          ${new Date(checkOut).toDateString()}
        </p>

        <p>
          <b>Total Price:</b>
          Rs. ${totalPrice}
        </p>

        <p>
          <b>Special Request:</b>
          ${
            specialRequest ||
            "None"
          }
        </p>

      </div>
      `,
    });

    /* =====================================================
       RESPONSE
    ===================================================== */

    return res.status(201).json({

      success: true,

      booking:
        populatedBooking,
    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};

/* =========================================================
   GET ALL BOOKINGS
========================================================= */
const getBookings = async (req, res) => {

  try {

    const bookings =
      await AllBooking.find()

        .populate("roomType")

        .populate("room")

        .sort({
          createdAt: -1,
        });

    return res.status(200).json({

      success: true,

      bookings,
    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};

/* =========================================================
   GET BOOKING BY ID
========================================================= */
const getBookingById = async (req, res) => {

  try {

    const booking =
      await AllBooking.findById(
        req.params.id
      )
        .populate("roomType")
        .populate("room");

    if (!booking) {

      return res.status(404).json({

        success: false,

        message:
          "Booking not found",
      });
    }

    return res.status(200).json({

      success: true,

      booking,
    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};

/* =========================================================
   UPDATE BOOKING
========================================================= */
const updateBooking = async (req, res) => {

  try {

    const booking =
      await AllBooking.findById(
        req.params.id
      );

    if (!booking) {

      return res.status(404).json({

        success: false,

        message:
          "Booking not found",
      });
    }

    booking.fullName =
      req.body.fullName ||
      booking.fullName;

    booking.email =
      req.body.email ||
      booking.email;

    booking.phone =
      req.body.phone ||
      booking.phone;

    booking.checkIn =
      req.body.checkIn ||
      booking.checkIn;

    booking.checkOut =
      req.body.checkOut ||
      booking.checkOut;

    booking.specialRequest =
      req.body.specialRequest ||
      booking.specialRequest;

    booking.totalPrice =
      req.body.totalPrice ||
      booking.totalPrice;

    booking.status =
      req.body.status ||
      booking.status;

    await booking.save();

    return res.status(200).json({

      success: true,

      booking,
    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};

/* =========================================================
   DELETE BOOKING
========================================================= */
const deleteBooking = async (req, res) => {

  try {

    const booking =
      await AllBooking.findById(
        req.params.id
      );

    if (!booking) {

      return res.status(404).json({

        success: false,

        message:
          "Booking not found",
      });
    }

    await AllBooking.findByIdAndDelete(
      req.params.id
    );

    return res.status(200).json({

      success: true,

      message:
        "Booking deleted successfully",
    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
};