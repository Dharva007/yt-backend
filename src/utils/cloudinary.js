import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

    // Configuration
    cloudinary.config({ 
        cloud_name: process.env.cloudinary_cloud_name, 
        api_key: process.env.cloudinary_api_key, 
        api_secret: process.env.cloudinary_api_secret 
        // Click 'View API Keys' above to copy your API secret
    });

    const uploadCloudinary = async (localFilePath) => { 
        try {
            if (!localFilePath) return null;
            const response = await cloudinary.uploader.upload(localFilePath, {resource_type: "auto"} );
            console.log("Cloudinary upload result:", response.url);
            return response;
        } catch (error) {
            fs.unlinkSync(localFilePath); // Delete the local file after upload
            console.error("Error uploading to Cloudinary:", error);
            return null;
        }
    }


export { uploadCloudinary };


    // // Upload an image
    //  const uploadResult = await cloudinary.uploader
    //    .upload(
    //        'https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg', {
    //            public_id: 'shoes',
    //        })
    //    .catch((error) => {
    //        console.log(error);
    //    });
    // console.log(uploadResult);
    