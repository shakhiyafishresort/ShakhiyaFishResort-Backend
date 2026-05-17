const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const RoomType = require("./routes/roomTypeRoute");
const RoomNumber = require("./routes/roomNumberRoute");
const RoomChecking = require("./routes/roomCheckingRoute");
const Booking = require("./routes/bookingRoutes");
const Dashboard = require("./routes/dashboardRoute");
const Blog = require("./routes/blogRoute");
const Login = require("./routes/LoginRoutes");
const Contect = require("./routes/contactRoute");
dotenv.config();

connectDB();

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* ROUTES */
app.use("/api/roomtypes", RoomType);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/roomnumbers", RoomNumber);
app.use("/api/roomchecking", RoomChecking);
app.use("/api/bookings", Booking);
app.use("/api/dashboard", Dashboard);
app.use("/api/blogs", Blog);
app.use("/api/auth", Login);
app.use("/api/contact", Contect);
/* SERVER */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`);
});