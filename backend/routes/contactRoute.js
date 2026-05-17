const express = require("express");

const router = express.Router();

const {
  createContact,
  getContacts,
  deleteContact,
} = require("../controllers/contactController");

/* CREATE MESSAGE */
router.post("/", createContact);

/* GET ALL MESSAGES (Admin) */
router.get("/", getContacts);

/* DELETE MESSAGE */
router.delete("/:id", deleteContact);

module.exports = router;