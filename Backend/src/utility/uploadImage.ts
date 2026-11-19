import cloudinary from "../config/cloudinary.js";

const uploadImage = (buffer) => {
    return new Promise((resolve, reject) => {

        cloudinary.uploader.upload_stream(
            { resource_type: "image" },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        ).end(buffer);
    });
};

export default uploadImage;