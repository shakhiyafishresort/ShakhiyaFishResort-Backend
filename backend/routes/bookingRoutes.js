const express = require("express");

const router = express.Router();

const {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking
} = require("../controllers/bookingController");

router.post("/book", createBooking);
router.get("/book", getBookings);
router.get("/book/:id", getBookingById);
router.put("/book/:id", updateBooking);
router.delete("/book/:id", deleteBooking);

module.exports = router;