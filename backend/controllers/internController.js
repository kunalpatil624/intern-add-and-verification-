const Intern = require('../models/Intern');
const path = require('path');
const fs = require('fs');
const { generateCertificate, generateOfferLetter, generateRecommendationLetter } = require('../utils/certificateGenerator');

// Ensure certificates directory exists (still needed for local generation before upload)
const certificatesDir = path.join(__dirname, '../certificates');
if (!fs.existsSync(certificatesDir)) {
    fs.mkdirSync(certificatesDir, { recursive: true });
}

// @desc    Get all interns
// @route   GET /api/interns
// @access  Private
exports.getAllInterns = async (req, res) => {
    try {
        const { status, department, search } = req.query;
        let query = {};

        if (status && status !== 'all') {
            query.status = status;
        }
        if (department && department !== 'all') {
            query.department = department;
        }
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { registerId: { $regex: search, $options: 'i' } },
                { role: { $regex: search, $options: 'i' } }
            ];
        }

        const interns = await Intern.find(query).sort({ createdAt: -1 });
        res.json({
            success: true,
            count: interns.length,
            data: interns
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get single intern
// @route   GET /api/interns/:id
// @access  Private
exports.getInternById = async (req, res) => {
    try {
        const intern = await Intern.findById(req.params.id);
        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }
        res.json({ success: true, data: intern });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create new intern
// @route   POST /api/interns
// @access  Private
exports.createIntern = async (req, res) => {
    try {
        const internData = { ...req.body };

        if (req.file) {
            internData.photoUrl = req.file.path; // Cloudinary URL
        }

        const intern = new Intern(internData);
        await intern.save();

        res.status(201).json({
            success: true,
            message: 'Intern added successfully!',
            data: intern
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Registration ID already exists'
            });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update intern
// @route   PUT /api/interns/:id
// @access  Private
exports.updateIntern = async (req, res) => {
    try {
        const updateData = { ...req.body };

        if (req.file) {
            updateData.photoUrl = req.file.path; // Cloudinary URL
        }

        const intern = await Intern.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        res.json({
            success: true,
            message: 'Intern updated successfully!',
            data: intern
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Delete intern
// @route   DELETE /api/interns/:id
// @access  Private
exports.deleteIntern = async (req, res) => {
    try {
        const intern = await Intern.findByIdAndDelete(req.params.id);

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        res.json({
            success: true,
            message: 'Intern deleted successfully!'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Upload certificate
// @route   POST /api/interns/:id/certificate
// @access  Private
exports.uploadCertificate = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No certificate file uploaded' });
        }

        const intern = await Intern.findByIdAndUpdate(
            req.params.id,
            {
                certificatePath: req.file.path, // Cloudinary URL or local path
                certificateIssued: true
            },
            { new: true }
        );

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        res.json({
            success: true,
            message: 'Certificate uploaded successfully!',
            data: intern
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Auto-generate certificate
// @route   POST /api/interns/:id/generate-certificate
// @access  Private
exports.generateCertificate = async (req, res) => {
    try {
        const intern = await Intern.findById(req.params.id);

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        // Generate certificate filename
        const fileName = `certificate-${intern.registerId}-${Date.now()}.pdf`;
        const outputPath = path.join(certificatesDir, fileName);

        // Generate the certificate PDF
        await generateCertificate(intern, outputPath);

        // Update intern record
        const updatedIntern = await Intern.findByIdAndUpdate(
            req.params.id,
            {
                certificatePath: `/certificates/${fileName}`,
                certificateIssued: true
            },
            { new: true }
        );

        res.json({
            success: true,
            message: 'Certificate generated successfully!',
            data: updatedIntern
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Upload agreement
// @route   POST /api/interns/:id/upload-agreement
// @access  Private
exports.uploadAgreement = async (req, res) => {
    try {
        const intern = await Intern.findById(req.params.id);

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        // Update intern with agreement URL
        const updatedIntern = await Intern.findByIdAndUpdate(
            req.params.id,
            { agreementUrl: req.file.path },
            { new: true }
        );

        res.json({
            success: true,
            message: 'Agreement uploaded successfully!',
            data: updatedIntern
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Generate Offer Letter
// @route   POST /api/interns/:id/generate-offer-letter
// @access  Private
exports.generateOfferLetterController = async (req, res) => {
    try {
        const intern = await Intern.findById(req.params.id);

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        // Generate offer letter filename
        const fileName = `offer-letter-${intern.registerId}-${Date.now()}.pdf`;
        const outputPath = path.join(certificatesDir, fileName);

        // Generate the offer letter PDF
        await generateOfferLetter(intern, outputPath);

        // Update intern record
        const updatedIntern = await Intern.findByIdAndUpdate(
            req.params.id,
            {
                offerLetterPath: `/certificates/${fileName}`,
                offerLetterIssued: true
            },
            { new: true }
        );

        res.json({
            success: true,
            message: 'Offer Letter generated successfully!',
            data: updatedIntern
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Generate Recommendation Letter
// @route   POST /api/interns/:id/generate-recommendation-letter
// @access  Private
exports.generateRecommendationLetterController = async (req, res) => {
    try {
        const intern = await Intern.findById(req.params.id);

        if (!intern) {
            return res.status(404).json({ success: false, message: 'Intern not found' });
        }

        // Generate recommendation letter filename
        const fileName = `recommendation-letter-${intern.registerId}-${Date.now()}.pdf`;
        const outputPath = path.join(certificatesDir, fileName);

        // Generate the recommendation letter PDF
        await generateRecommendationLetter(intern, outputPath);

        // Update intern record
        const updatedIntern = await Intern.findByIdAndUpdate(
            req.params.id,
            {
                recommendationLetterPath: `/certificates/${fileName}`,
                recommendationLetterIssued: true
            },
            { new: true }
        );

        res.json({
            success: true,
            message: 'Recommendation Letter generated successfully!',
            data: updatedIntern
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/interns/stats/dashboard
// @access  Private
exports.getDashboardStats = async (req, res) => {
    try {
        const totalInterns = await Intern.countDocuments();
        const activeInterns = await Intern.countDocuments({ status: 'Active' });
        const completedInterns = await Intern.countDocuments({ status: 'Completed' });
        const certificatesIssued = await Intern.countDocuments({ certificateIssued: true });

        // Get department-wise count
        const departmentStats = await Intern.aggregate([
            { $group: { _id: '$department', count: { $sum: 1 } } }
        ]);

        // Get role-wise count
        const roleStats = await Intern.aggregate([
            { $group: { _id: '$role', count: { $sum: 1 } } }
        ]);

        res.json({
            success: true,
            data: {
                totalInterns,
                activeInterns,
                completedInterns,
                certificatesIssued,
                departmentStats,
                roleStats
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get top verified interns
// @route   GET /api/interns/public/verified
// @access  Public
exports.getPublicVerifiedInterns = async (req, res) => {
    try {
        // Only show interns who are publicly verifiable
        const verifiedInterns = await Intern.find({
            certificateIssued: true,
            isPubliclyVerifiable: true
        })
            .select('name registerId status')
            .sort({ createdAt: -1 })
            .limit(10);

        res.json({
            success: true,
            data: verifiedInterns
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Verify intern by registration ID or reference ID
// @route   GET /api/interns/public/verify/:searchId
// @access  Public
exports.verifyInternByRegisterId = async (req, res) => {
    try {
        const searchId = req.params.registerId;

        // Search by registerId first, then by referenceId
        // Only find interns who are publicly verifiable
        let intern = await Intern.findOne({ registerId: searchId, isPubliclyVerifiable: true })
            .select('name registerId referenceId status startDate endDate isPubliclyVerifiable');

        // If not found by registerId, try referenceId
        if (!intern) {
            intern = await Intern.findOne({ referenceId: searchId, isPubliclyVerifiable: true })
                .select('name registerId referenceId status startDate endDate isPubliclyVerifiable');
        }

        if (!intern) {
            return res.status(404).json({
                success: false,
                message: 'Internship record not found or not available for public verification'
            });
        }

        res.json({
            success: true,
            data: {
                name: intern.name,
                registerId: intern.registerId,
                referenceId: intern.referenceId || null,
                status: intern.status,
                startDate: intern.startDate,
                endDate: intern.endDate,
                company: 'NISH E SERVICE'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
