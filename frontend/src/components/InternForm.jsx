import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
    User,
    Mail,
    Phone,
    Briefcase,
    Building2,
    GraduationCap,
    Calendar,
    DollarSign,
    UserCircle,
    FileText,
    Save,
    X,
    Upload,
    Hash,
    Globe
} from 'lucide-react';
import { createIntern, updateIntern, getInternById, BASE_URL } from '../services/api';

const InternForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: '',
        department: '',
        college: '',
        referenceId: '',
        startDate: '',
        endDate: '',
        status: 'Active',
        mentor: '',
        stipend: '',
        notes: '',
        photo: null,
        isPubliclyVerifiable: false
    });

    useEffect(() => {
        if (id) {
            fetchInternData();
        }
    }, [id]);

    const fetchInternData = async () => {
        try {
            const response = await getInternById(id);
            const intern = response.data.data;
            if (intern) {
                setFormData({
                    name: intern.name || '',
                    email: intern.email || '',
                    phone: intern.phone || '',
                    role: intern.role || '',
                    department: intern.department || '',
                    college: intern.college || '',
                    referenceId: intern.referenceId || '',
                    startDate: intern.startDate ? intern.startDate.split('T')[0] : '',
                    endDate: intern.endDate ? intern.endDate.split('T')[0] : '',
                    status: intern.status || 'Active',
                    mentor: intern.mentor || '',
                    stipend: intern.stipend || '',
                    notes: intern.notes || '',
                    photo: null,
                    isPubliclyVerifiable: intern.isPubliclyVerifiable || false
                });
                if (intern.photoUrl) {
                    setPhotoPreview(intern.photoUrl.startsWith('http') ? intern.photoUrl : `${BASE_URL}${intern.photoUrl}`);
                }
            }
        } catch (error) {
            toast.error('Failed to load intern data');
            navigate('/interns');
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files && files[0]) {
            setFormData(prev => ({ ...prev, [name]: files[0] }));
            setPhotoPreview(URL.createObjectURL(files[0]));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (id) {
                await updateIntern(id, formData);
                toast.success('Intern updated successfully!');
            } else {
                await createIntern(formData);
                toast.success('Intern added successfully!');
            }
            navigate('/interns');
        } catch (error) {
            const message = error.response?.data?.message || 'Something went wrong';
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const departments = [
        'Engineering',
        'Marketing',
        'Human Resources',
        'Finance',
        'Design',
        'Sales',
        'Operations',
        'IT',
        'Research & Development',
        'Customer Support'
    ];

    const roles = [
        'Software Development Intern',
        'Web Development Intern',
        'Data Science Intern',
        'UI/UX Design Intern',
        'Marketing Intern',
        'HR Intern',
        'Finance Intern',
        'Content Writing Intern',
        'Graphic Design Intern',
        'Business Development Intern'
    ];

    const statuses = [
        'Active',
        'Completed',
        'Terminated',
        'On Hold',
        'Terminated (Terms Violation)',
        'Attendance Report Pending',
        'Report Generated',
        'Report Not Generated',
        'Terminated (Internal Issue)'
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="card p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {id ? 'Edit Intern' : 'Register New Intern'}
                        </h2>
                        <p className="text-gray-500 mt-1">
                            {id ? 'Update the intern information below' : 'Fill in the details to add a new intern'}
                        </p>
                    </div>
                    {id && (
                        <button
                            onClick={() => navigate('/interns')}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-6 h-6 text-gray-500" />
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Photo Upload */}
                    <div className="flex justify-center mb-8">
                        <div className="relative group">
                            <div className="w-28 h-28 rounded-lg bg-gray-100 
                            border-2 border-dashed border-gray-300 flex items-center justify-center 
                            overflow-hidden group-hover:border-blue-500 transition-colors">
                                {photoPreview ? (
                                    <img
                                        src={photoPreview}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <Upload className="w-8 h-8 text-gray-400" />
                                )}
                            </div>
                            <input
                                type="file"
                                name="photo"
                                accept="image/*"
                                onChange={handleChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <p className="text-xs text-gray-500 text-center mt-2">Upload Photo</p>
                        </div>
                    </div>

                    {/* Personal Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-200">
                            <User className="w-5 h-5 text-blue-600" />
                            Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Full Name *</label>
                                <div className="relative">
                                    <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter full name"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">Email Address *</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter email address"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">Phone Number *</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter phone number"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">College/University</label>
                                <div className="relative">
                                    <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="college"
                                        value={formData.college}
                                        onChange={handleChange}
                                        placeholder="Enter college name"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">Reference ID (Optional)</label>
                                <div className="relative">
                                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="referenceId"
                                        value={formData.referenceId}
                                        onChange={handleChange}
                                        placeholder="Enter reference ID (if any)"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Internship Details */}
                    <div className="space-y-4 pt-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-200">
                            <Briefcase className="w-5 h-5 text-blue-600" />
                            Internship Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Role/Position *</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        required
                                        className="select-field pl-10"
                                    >
                                        <option value="">Select Role</option>
                                        {roles.map(role => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="label">Department *</label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <select
                                        name="department"
                                        value={formData.department}
                                        onChange={handleChange}
                                        required
                                        className="select-field pl-10"
                                    >
                                        <option value="">Select Department</option>
                                        {departments.map(dept => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="label">Start Date *</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        required
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">End Date *</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="date"
                                        name="endDate"
                                        value={formData.endDate}
                                        onChange={handleChange}
                                        required
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">Status</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="select-field"
                                >
                                    {statuses.map(status => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="label">Mentor/Supervisor</label>
                                <div className="relative">
                                    <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="mentor"
                                        value={formData.mentor}
                                        onChange={handleChange}
                                        placeholder="Enter mentor name"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="label">Stipend (per month)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="number"
                                        name="stipend"
                                        value={formData.stipend}
                                        onChange={handleChange}
                                        placeholder="Enter stipend amount"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-4 pt-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-200">
                            <FileText className="w-5 h-5 text-blue-600" />
                            Additional Notes
                        </h3>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Add any additional notes or comments about the intern..."
                            className="input-field resize-none"
                        />
                    </div>

                    {/* Public Verification Toggle */}
                    <div className="space-y-4 pt-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-200">
                            <Globe className="w-5 h-5 text-blue-600" />
                            Public Verification
                        </h3>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-200">
                            <div>
                                <p className="font-medium text-gray-900">Allow Public Verification</p>
                                <p className="text-sm text-gray-500">Enable this to allow the intern's certificate to be verified on the public page</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, isPubliclyVerifiable: !prev.isPubliclyVerifiable }))}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${formData.isPubliclyVerifiable ? 'bg-blue-600' : 'bg-gray-300'
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.isPubliclyVerifiable ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </button>
                        </div>
                        {formData.isPubliclyVerifiable && (
                            <div className="flex items-center gap-2 text-green-600 text-sm">
                                <Globe className="w-4 h-4" />
                                <span>This intern will be visible on the public verification page</span>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                        {id && (
                            <button
                                type="button"
                                onClick={() => navigate('/interns')}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary flex items-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    {id ? 'Updating...' : 'Saving...'}
                                </>
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    {id ? 'Update Intern' : 'Save Intern'}
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InternForm;
