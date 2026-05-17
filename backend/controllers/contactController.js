const Contact = require("../models/ContactModel");

/* ================= CREATE MESSAGE ================= */
exports.createContact = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
    } = req.body;

    const newContact = new Contact({
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
    });

    await newContact.save();

    res.status(201).json({
      message: "Message sent successfully",
      data: newContact,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ================= GET ALL MESSAGES ================= */
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.json(contacts);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ================= DELETE MESSAGE ================= */
exports.deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted successfully" });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};