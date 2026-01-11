import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    Download,
    Upload,
    Eye,
    Award,
    RefreshCw,
    Plus,
    ChevronDown,
    X,
    Calendar,
    Mail,
    Phone,
    Building2,
    GraduationCap,
    FileText,
    Send,
    Hash,
    Globe
} from 'lucide-react';
import { getInterns, deleteIntern, uploadCertificate, generateCertificate, generateOfferLetter, generateRecommendationLetter, BASE_URL } from '../services/api';

const InternList = () => {
    const navigate = useNavigate();
    const [interns, setInterns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [departmentFilter, setDepartmentFilter] = useState('all');
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [viewingIntern, setViewingIntern] = useState(null);
    const [uploadingCertificate, setUploadingCertificate] = useState(null);
    const [generatingOfferLetter, setGeneratingOfferLetter] = useState(null);
    const [generatingRecommendation, setGeneratingRecommendation] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await getInterns();
            setInterns(response.data.data || []);
        } catch (error) {
            console.error('Error fetching interns:', error);
            toast.error('Failed to load interns');
        } finally {
            setLoading(false);
        }
    };

    const filteredInterns = interns.filter(intern => {
        const matchesSearch =
            intern.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.registerId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.role?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = statusFilter === 'all' || intern.status === statusFilter;
        const matchesDepartment = departmentFilter === 'all' || intern.department === departmentFilter;

        return matchesSearch && matchesStatus && matchesDepartment;
    });

    const departments = [...new Set(interns.map(i => i.department).filter(Boolean))];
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

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this intern?')) return;

        try {
            await deleteIntern(id);
            toast.success('Intern deleted successfully!');
            fetchData();
        } catch (error) {
            toast.error('Failed to delete intern');
        }
        setActiveDropdown(null);
    };

    const handleCertificateUpload = async (e, internId) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            setUploadingCertificate(internId);
            await uploadCertificate(internId, file);
            toast.success('Certificate uploaded successfully!');
            fetchData();
        } catch (error) {
            toast.error('Failed to upload certificate');
        } finally {
            setUploadingCertificate(null);
        }
    };

    const handleGenerateCertificate = async (internId) => {
        try {
            setUploadingCertificate(internId);
            await generateCertificate(internId);
            toast.success('Certificate generated successfully!');
            fetchData();
        } catch (error) {
            toast.error('Failed to generate certificate');
        } finally {
            setUploadingCertificate(null);
        }
    };

    const handleGenerateOfferLetter = async (internId) => {
        try {
            setGeneratingOfferLetter(internId);
            await generateOfferLetter(internId);
            toast.success('Offer Letter generated successfully!');
            fetchData();
        } catch (error) {
            toast.error('Failed to generate Offer Letter');
        } finally {
            setGeneratingOfferLetter(null);
        }
    };

    const handleGenerateRecommendation = async (internId) => {
        try {
            setGeneratingRecommendation(internId);
            await generateRecommendationLetter(internId);
            toast.success('Recommendation Letter generated successfully!');
            fetchData();
        } catch (error) {
            toast.error('Failed to generate Recommendation Letter');
        } finally {
            setGeneratingRecommendation(null);
        }
    };

    const handleDownloadDocument = (path, internName, documentType) => {
        if (!path) {
            toast.error(`No ${documentType} available`);
            return;
        }

        const link = document.createElement('a');
        link.href = path.startsWith('http') ? path : `${BASE_URL}${path}`;
        link.download = `${documentType}-${internName.replace(/\s+/g, '-')}.pdf`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success(`${documentType} download started!`);
    };

    const handleDownloadCertificate = (path, internName) => {
        if (!path) {
            toast.error('No certificate available');
            return;
        }

        // Create a temporary link element to force download
        const link = document.createElement('a');
        link.href = `${BASE_URL}${path}`;
        link.download = `Certificate-${internName.replace(/\s+/g, '-')}.pdf`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success('Certificate download started!');
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getStatusBadge = (status) => {
        const styles = {
            'Active': 'badge-active',
            'Completed': 'badge-completed',
            'Terminated': 'badge-terminated',
            'On Hold': 'badge-hold',
            'Terminated (Terms Violation)': 'badge-terminated',
            'Attendance Report Pending': 'badge-hold',
            'Report Generated': 'badge-completed',
            'Report Not Generated': 'badge-terminated',
            'Terminated (Internal Issue)': 'badge-terminated',
        };
        return styles[status] || 'badge-active';
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="w-12 h-12 border-4 border-gray-200 rounded-full animate-spin border-t-blue-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Filters Bar */}
            <div className="card p-4">
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                    {/* Search */}
                    <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-2 
                        border border-gray-200 focus-within:border-blue-500 
                        transition-colors flex-1 max-w-md w-full">
                        <Search className="w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, email, ID, or role..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-transparent border-none outline-none text-sm text-gray-900 
                       placeholder-gray-400 w-full"
                        />
                        {searchQuery && (
                            <button onClick={() => setSearchQuery('')}>
                                <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                            </button>
                        )}
                    </div>

                    {/* Filter Dropdowns */}
                    <div className="flex items-center gap-3 flex-wrap">
                        <div className="relative">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-10
                         text-sm text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                                <option value="all">All Status</option>
                                {statuses.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>

                        <div className="relative">
                            <select
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                                className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-10
                         text-sm text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                                <option value="all">All Departments</option>
                                {departments.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>

                        <button
                            onClick={fetchData}
                            className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 
                       transition-colors"
                        >
                            <RefreshCw className="w-5 h-5 text-gray-600" />
                        </button>

                        <button
                            onClick={() => navigate('/add-intern')}
                            className="btn-primary flex items-center gap-2 !py-2"
                        >
                            <Plus className="w-4 h-4" />
                            Add Intern
                        </button>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mt-4 flex items-center justify-between text-sm">
                    <p className="text-gray-500">
                        Showing <span className="text-gray-900 font-medium">{filteredInterns.length}</span> of{' '}
                        <span className="text-gray-900 font-medium">{interns.length}</span> interns
                    </p>
                    {(searchQuery || statusFilter !== 'all' || departmentFilter !== 'all') && (
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setStatusFilter('all');
                                setDepartmentFilter('all');
                            }}
                            className="text-blue-600 hover:text-blue-700 transition-colors font-medium"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>
            </div>

            {/* Table */}
            {filteredInterns.length > 0 ? (
                <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th className="table-header">Intern</th>
                                    <th className="table-header">Register ID</th>
                                    <th className="table-header">Role</th>
                                    <th className="table-header">Department</th>
                                    <th className="table-header">Duration</th>
                                    <th className="table-header">Status</th>
                                    <th className="table-header">Certificate</th>
                                    <th className="table-header text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredInterns.map((intern) => (
                                    <tr
                                        key={intern._id}
                                        className="hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="table-cell">
                                            <div className="flex items-center gap-3">
                                                {intern.photoUrl ? (
                                                    <img
                                                        src={intern.photoUrl}
                                                        alt={intern.name}
                                                        className="w-10 h-10 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-lg bg-blue-600 
                                      flex items-center justify-center text-white font-bold text-sm">
                                                        {intern.name?.charAt(0)?.toUpperCase() || 'I'}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-medium text-gray-900">{intern.name}</p>
                                                    <p className="text-xs text-gray-500">{intern.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="table-cell">
                                            <span className="font-mono text-blue-600 font-medium">{intern.registerId}</span>
                                        </td>
                                        <td className="table-cell">{intern.role}</td>
                                        <td className="table-cell">{intern.department}</td>
                                        <td className="table-cell">
                                            <div className="text-xs">
                                                <p className="text-gray-700">{formatDate(intern.startDate)}</p>
                                                <p className="text-gray-500">to {formatDate(intern.endDate)}</p>
                                            </div>
                                        </td>
                                        <td className="table-cell">
                                            <span className={getStatusBadge(intern.status)}>
                                                {intern.status}
                                            </span>
                                        </td>
                                        <td className="table-cell">
                                            {intern.certificateIssued ? (
                                                <button
                                                    onClick={() => handleDownloadCertificate(intern.certificatePath, intern.name)}
                                                    className="flex items-center gap-2 text-green-600 hover:text-green-700 
                                   transition-colors text-sm font-medium"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Download
                                                </button>
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => handleGenerateCertificate(intern._id)}
                                                        disabled={uploadingCertificate === intern._id}
                                                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 
                                        transition-colors text-sm font-medium disabled:opacity-50"
                                                    >
                                                        {uploadingCertificate === intern._id ? (
                                                            <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 
                                          rounded-full animate-spin" />
                                                        ) : (
                                                            <Award className="w-4 h-4" />
                                                        )}
                                                        Generate
                                                    </button>
                                                    <span className="text-gray-300">|</span>
                                                    <label className="flex items-center gap-1 text-orange-600 hover:text-orange-700 
                                        transition-colors cursor-pointer text-sm font-medium">
                                                        <Upload className="w-4 h-4" />
                                                        Upload
                                                        <input
                                                            type="file"
                                                            accept=".pdf,.jpg,.jpeg,.png"
                                                            onChange={(e) => handleCertificateUpload(e, intern._id)}
                                                            className="hidden"
                                                        />
                                                    </label>
                                                </div>
                                            )}
                                        </td>
                                        <td className="table-cell text-right">
                                            <div className="relative inline-block">
                                                <button
                                                    onClick={() => setActiveDropdown(activeDropdown === intern._id ? null : intern._id)}
                                                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                                >
                                                    <MoreVertical className="w-4 h-4 text-gray-500" />
                                                </button>

                                                {activeDropdown === intern._id && (
                                                    <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200
                                        rounded-lg overflow-hidden shadow-lg z-50">
                                                        <button
                                                            onClick={() => {
                                                                setViewingIntern(intern);
                                                                setActiveDropdown(null);
                                                            }}
                                                            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-gray-700 
                                       hover:bg-gray-50 transition-colors"
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                            View Details
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                navigate(`/edit-intern/${intern._id}`);
                                                                setActiveDropdown(null);
                                                            }}
                                                            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-gray-700 
                                       hover:bg-gray-50 transition-colors"
                                                        >
                                                            <Edit2 className="w-4 h-4" />
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(intern._id)}
                                                            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 
                                       hover:bg-red-50 transition-colors"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                            Delete
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="card p-12 text-center">
                    <div className="w-20 h-20 mx-auto rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                        <Search className="w-10 h-10 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No interns found</h3>
                    <p className="text-gray-500 mb-6">
                        {searchQuery || statusFilter !== 'all' || departmentFilter !== 'all'
                            ? 'Try adjusting your search or filter criteria'
                            : 'Get started by adding your first intern'}
                    </p>
                    <button onClick={() => navigate('/add-intern')} className="btn-primary">
                        <Plus className="w-4 h-4 mr-2 inline" />
                        Add New Intern
                    </button>
                </div>
            )}

            {/* View Details Modal */}
            {viewingIntern && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    {viewingIntern.photoUrl ? (
                                        <img
                                            src={viewingIntern.photoUrl}
                                            alt={viewingIntern.name}
                                            className="w-16 h-16 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 rounded-lg bg-blue-600 
                                flex items-center justify-center text-white font-bold text-xl">
                                            {viewingIntern.name?.charAt(0)?.toUpperCase() || 'I'}
                                        </div>
                                    )}
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">{viewingIntern.name}</h2>
                                        <p className="text-gray-500">{viewingIntern.email}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setViewingIntern(null)}
                                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                    <Mail className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Email</p>
                                        <p className="text-sm text-gray-900">{viewingIntern.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                    <Phone className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Phone</p>
                                        <p className="text-sm text-gray-900">{viewingIntern.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                    <Building2 className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Department & Role</p>
                                        <p className="text-sm text-gray-900">{viewingIntern.department} - {viewingIntern.role}</p>
                                    </div>
                                </div>
                                {viewingIntern.college && (
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                        <GraduationCap className="w-5 h-5 text-gray-400" />
                                        <div>
                                            <p className="text-xs text-gray-500">College</p>
                                            <p className="text-sm text-gray-900">{viewingIntern.college}</p>
                                        </div>
                                    </div>
                                )}
                                {viewingIntern.referenceId && (
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                                        <Hash className="w-5 h-5 text-blue-500" />
                                        <div>
                                            <p className="text-xs text-blue-600">Reference ID</p>
                                            <p className="text-sm font-medium text-blue-800">{viewingIntern.referenceId}</p>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                    <Calendar className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <p className="text-xs text-gray-500">Internship Period</p>
                                        <p className="text-sm text-gray-900">
                                            {formatDate(viewingIntern.startDate)} - {formatDate(viewingIntern.endDate)}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <Award className="w-5 h-5 text-gray-400" />
                                        <div>
                                            <p className="text-xs text-gray-500">Status</p>
                                            <span className={getStatusBadge(viewingIntern.status)}>
                                                {viewingIntern.status}
                                            </span>
                                        </div>
                                    </div>
                                    {viewingIntern.stipend > 0 && (
                                        <div className="text-right">
                                            <p className="text-xs text-gray-500">Stipend</p>
                                            <p className="text-sm font-medium text-green-600">₹{viewingIntern.stipend}/month</p>
                                        </div>
                                    )}
                                </div>
                                {viewingIntern.mentor && (
                                    <div className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                                        <p className="text-xs text-gray-500 mb-1">Mentor</p>
                                        <p className="text-sm text-gray-900">{viewingIntern.mentor}</p>
                                    </div>
                                )}
                                {viewingIntern.notes && (
                                    <div className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                                        <p className="text-xs text-gray-500 mb-1">Notes</p>
                                        <p className="text-sm text-gray-700">{viewingIntern.notes}</p>
                                    </div>
                                )}

                                {/* Public Verification Status */}
                                <div className={`flex items-center gap-3 p-3 rounded-lg border ${viewingIntern.isPubliclyVerifiable
                                        ? 'bg-green-50 border-green-200'
                                        : 'bg-gray-50 border-gray-200'
                                    }`}>
                                    <Globe className={`w-5 h-5 ${viewingIntern.isPubliclyVerifiable ? 'text-green-500' : 'text-gray-400'
                                        }`} />
                                    <div>
                                        <p className="text-xs text-gray-500">Public Verification</p>
                                        <p className={`text-sm font-medium ${viewingIntern.isPubliclyVerifiable ? 'text-green-700' : 'text-gray-600'
                                            }`}>
                                            {viewingIntern.isPubliclyVerifiable ? 'Enabled' : 'Disabled'}
                                        </p>
                                    </div>
                                </div>

                                {/* Documents Section */}
                                <div className="pt-4 mt-4 border-t border-gray-200">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-blue-600" />
                                        Documents
                                    </h4>
                                    <div className="space-y-2">
                                        {/* Certificate */}
                                        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                                            <div className="flex items-center gap-2">
                                                <Award className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm text-gray-700">Certificate</span>
                                            </div>
                                            {viewingIntern.certificateIssued ? (
                                                <button
                                                    onClick={() => handleDownloadDocument(viewingIntern.certificatePath, viewingIntern.name, 'Certificate')}
                                                    className="flex items-center gap-1 text-green-600 hover:text-green-700 text-sm font-medium"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Download
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleGenerateCertificate(viewingIntern._id)}
                                                    disabled={uploadingCertificate === viewingIntern._id}
                                                    className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium disabled:opacity-50"
                                                >
                                                    {uploadingCertificate === viewingIntern._id ? (
                                                        <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                                                    ) : (
                                                        <Award className="w-4 h-4" />
                                                    )}
                                                    Generate
                                                </button>
                                            )}
                                        </div>

                                        {/* Offer Letter */}
                                        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                                            <div className="flex items-center gap-2">
                                                <Send className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm text-gray-700">Offer Letter</span>
                                            </div>
                                            {viewingIntern.offerLetterIssued ? (
                                                <button
                                                    onClick={() => handleDownloadDocument(viewingIntern.offerLetterPath, viewingIntern.name, 'Offer-Letter')}
                                                    className="flex items-center gap-1 text-green-600 hover:text-green-700 text-sm font-medium"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Download
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleGenerateOfferLetter(viewingIntern._id)}
                                                    disabled={generatingOfferLetter === viewingIntern._id}
                                                    className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium disabled:opacity-50"
                                                >
                                                    {generatingOfferLetter === viewingIntern._id ? (
                                                        <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                                                    ) : (
                                                        <Send className="w-4 h-4" />
                                                    )}
                                                    Generate
                                                </button>
                                            )}
                                        </div>

                                        {/* Recommendation Letter */}
                                        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                                            <div className="flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm text-gray-700">Recommendation Letter</span>
                                            </div>
                                            {viewingIntern.recommendationLetterIssued ? (
                                                <button
                                                    onClick={() => handleDownloadDocument(viewingIntern.recommendationLetterPath, viewingIntern.name, 'Recommendation-Letter')}
                                                    className="flex items-center gap-1 text-green-600 hover:text-green-700 text-sm font-medium"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Download
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleGenerateRecommendation(viewingIntern._id)}
                                                    disabled={generatingRecommendation === viewingIntern._id}
                                                    className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium disabled:opacity-50"
                                                >
                                                    {generatingRecommendation === viewingIntern._id ? (
                                                        <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                                                    ) : (
                                                        <FileText className="w-4 h-4" />
                                                    )}
                                                    Generate
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                                <button
                                    onClick={() => {
                                        navigate(`/edit-intern/${viewingIntern._id}`);
                                        setViewingIntern(null);
                                    }}
                                    className="btn-secondary flex-1 flex items-center justify-center gap-2"
                                >
                                    <Edit2 className="w-4 h-4" />
                                    Edit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InternList;
