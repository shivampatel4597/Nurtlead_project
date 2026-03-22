const ImageKit = require('imagekit')


const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadImage(file) {
  if (!file) return { url: "https://ik.imagekit.io/default.jpg", fileId: null };
  return imagekit.upload({ file: file.buffer, fileName: file.originalname, folder: "/uploads" });
}

module.exports = {uploadImage}