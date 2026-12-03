const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({
  storage,
});

module.exports = upload;

// ?Multer is an Express middleware used to handle file uploads.
// ! Incoming multipart/form-data request se uploaded file ko receive karta hai, us file ki information/data ko process karta hai, aur hume req.file ya req.files ke through available karata hai.
