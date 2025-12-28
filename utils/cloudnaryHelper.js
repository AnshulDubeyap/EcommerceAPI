const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (file) => {
  const result = await cloudinary.uploader.upload(file.path, {
    folder: "products",
  });
  return result.secure_url;
};

module.exports = uploadToCloudinary;