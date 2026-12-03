const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      // ! Data ko stream ke form mein receive karke Cloudinary par upload karo. = upload_stream
      {
        folder: "creatorHub",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

module.exports = uploadToCloudinary;

// req.file
//    ↓
// req.file.buffer

// mein Buffer ke form mein hai.

// Cloudinary ka:

// upload_stream()

// stream ke saath kaam karta hai.

// So hume:

// Buffer → Stream

// convert karna hai.

// streamifier ka kaam exactly yehi hai.
