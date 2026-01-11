const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { uploadPhoto, uploadAgreement, uploadCertificate } = require('../config/cloudinary');
const {
    getAllInterns,
    getInternById,
    createIntern,
    updateIntern,
    deleteIntern,
    uploadCertificate: uploadCertificateController,
    generateCertificate,
    uploadAgreement: uploadAgreementController,
    generateOfferLetterController,
    generateRecommendationLetterController,
    getDashboardStats,
    getPublicVerifiedInterns,
    verifyInternByRegisterId
} = require('../controllers/internController');

// Public verification routes (No auth required)
router.get('/public/verified', getPublicVerifiedInterns);
router.get('/public/verify/:registerId', verifyInternByRegisterId);

// All other routes are protected
router.use(authMiddleware);

// GET all interns
router.get('/', getAllInterns);

// GET dashboard stats
router.get('/stats/dashboard', getDashboardStats);

// GET single intern
router.get('/:id', getInternById);

// POST create new intern
router.post('/', uploadPhoto.single('photo'), createIntern);

// PUT update intern
router.put('/:id', uploadPhoto.single('photo'), updateIntern);

// DELETE intern
router.delete('/:id', deleteIntern);

// POST upload certificate
router.post('/:id/certificate', uploadCertificate.single('certificate'), uploadCertificateController);

// POST auto-generate certificate
router.post('/:id/generate-certificate', generateCertificate);

// POST upload agreement
router.post('/:id/upload-agreement', uploadAgreement.single('agreement'), uploadAgreementController);

// POST generate offer letter
router.post('/:id/generate-offer-letter', generateOfferLetterController);

// POST generate recommendation letter
router.post('/:id/generate-recommendation-letter', generateRecommendationLetterController);

module.exports = router;
