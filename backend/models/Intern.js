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
        enum: ['Active', 'Completed', 'Terminated', 'On Hold'],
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
