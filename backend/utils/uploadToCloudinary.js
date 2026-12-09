import { Readable } from "node:stream";
import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "sri-suganya-cars",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          if (error.http_code === 403) {
            return reject(
              new Error(
                "Cloudinary rejected the upload (403): your CLOUDINARY_API_KEY is missing create/upload permission in Cloudinary Console."
              )
            );
          }

          return reject(error);
        }

        resolve(result);
      }
    );

    Readable.from([buffer]).pipe(uploadStream);
  });
};

export default uploadToCloudinary;
