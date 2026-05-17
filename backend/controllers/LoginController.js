const Admin =
  require("../models/LoginModel");

const bcrypt =
  require("bcryptjs");

const jwt =
  require("jsonwebtoken");


const registerAdmin =
  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
      } = req.body;

      /* VALIDATION */

      if (
        !name ||
        !email ||
        !password
      ) {
        return res.status(400).json({
          message:
            "All fields are required",
        });
      }

   

      const existingAdmin =
        await Admin.findOne({
          email,
        });

      if (existingAdmin) {
        return res.status(400).json({
          message:
            "Admin already exists",
        });
      }

  

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

    

      const admin =
        await Admin.create({
          name,
          email,
          password:
            hashedPassword,
        });

      res.status(201).json({
        success: true,

        message:
          "Admin Registered Successfully",

        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
        },
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  };



const loginAdmin =
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;



      if (
        !email ||
        !password
      ) {
        return res.status(400).json({
          message:
            "Email and Password are required",
        });
      }



      const admin =
        await Admin.findOne({
          email,
        });

      if (!admin) {
        return res.status(400).json({
          message:
            "Invalid Email or Password",
        });
      }



      const isMatch =
        await bcrypt.compare(
          password,
          admin.password
        );

      if (!isMatch) {
        return res.status(400).json({
          message:
            "Invalid Email or Password",
        });
      }

 
      const token =
        jwt.sign(
          {
            id: admin._id,
            email: admin.email,
          },

          process.env.JWT_SECRET,

          {
            expiresIn: "7d",
          }
        );



      res.status(200).json({
        success: true,

        message:
          "Login Successful",

        token,

        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
        },
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  };

module.exports = {
  registerAdmin,
  loginAdmin,
};