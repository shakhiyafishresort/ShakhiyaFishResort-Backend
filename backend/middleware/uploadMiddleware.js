const multer = require("multer");
const path = require("path");

/* ================= STORAGE ================= */
const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {

    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  },
});

/* ================= FILE FILTER ================= */
const fileFilter = (req, file, cb) => {

  const allowedTypes =
    /jpeg|jpg|png|webp/;

  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimetype = allowedTypes.test(
    file.mimetype
  );

  if (extname && mimetype) {

    return cb(null, true);

  } else {

    cb(
      new Error(
        "Only Images Are Allowed"
      )
    );
  }
};

/* ================= MULTER ================= */
const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;