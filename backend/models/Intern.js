const mongoose = require('mongoose');

const internSchema = new mongoose.Schema({
    registerId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    college: {
        type: String,
        trim: true
    },
    referenceId: {
        type: String,
        trim: true,
        sparse: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: [
            'Active',
            'Completed',
            'Terminated',
            'On Hold',
            'Terminated (Terms Violation)',
            'Attendance Report Pending',
            'Report Generated',
            'Report Not Generated',
            'Terminated (Internal Issue)'
        ],
        default: 'Active'
    },
    mentor: {
        type: String,
        trim: true
    },
    stipend: {
        type: Number,
        default: 0
    },
    isPubliclyVerifiable: {
        type: Boolean,
        default: false
    },
    certificateIssued: {
        type: Boolean,
        default: false
    },
    certificatePath: {
        type: String,
        default: ''
    },
    notes: {
        type: String,
        trim: true
    },
    photoUrl: {
        type: String,
        default: ''
    },
    agreementUrl: {
        type: String,
        default: ''
    },
    offerLetterPath: {
        type: String,
        default: ''
    },
    offerLetterIssued: {
        type: Boolean,
        default: false
    },
    recommendationLetterPath: {
        type: String,
        default: ''
    },
    recommendationLetterIssued: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Auto-generate registerId before validation
internSchema.pre('validate', async function (next) {
    if (!this.registerId) {
        const count = await mongoose.model('Intern').countDocuments();
        const year = new Date().getFullYear();
        this.registerId = `INT-${year}-${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('Intern', internSchema);
