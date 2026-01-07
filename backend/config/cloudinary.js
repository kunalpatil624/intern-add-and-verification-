const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'your-cloud-name',
    api_key: process.env.CLOUDINARY_API_KEY || 'your-api-key',
    api_secret: process.env.CLOUDINARY_API_SECRET || 'your-api-secret'
});

// Storage for intern photos
const photoStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'intern-photos',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        transformation: [{ width: 500, height: 500, crop: 'limit' }]
    }
});

// Storage for agreements/terms & conditions
const agreementStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'intern-agreements',
        allowed_formats: ['pdf'],
        resource_type: 'raw' // Required for non-image files
    }
});

// Storage for certificates (already generated PDFs)
const certificateStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'intern-certificates',
        allowed_formats: ['pdf'],
        resource_type: 'raw'
    }
});

// Multer instances
const uploadPhoto = multer({ storage: photoStorage });
const uploadAgreement = multer({ storage: agreementStorage });
const uploadCertificate = multer({ storage: certificateStorage });

module.exports = {
    cloudinary,
    uploadPhoto,
    uploadAgreement,
    uploadCertificate
};
