import cloudinary from "../Config/cloudinary.js";
const uploadImage = (buffer) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ resource_type: "image" }, (error, result) => {
            if (error) {
                reject(error);
            }
            else if (result) {
                resolve(result);
            }
            else {
                reject(new Error("Cloudinary did not return an upload result"));
            }
        }).end(buffer);
    });
};
export default uploadImage;
//# sourceMappingURL=uploadImage.js.map