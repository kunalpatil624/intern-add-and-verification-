import { useState, useEffect } from 'react';
import { Search, CheckCircle, XCircle, Building2, Award } from 'lucide-react';
import { getVerifiedInterns, verifyIntern } from '../services/api';
import { toast } from 'react-hot-toast';

const VerifyIntern = () => {
    const [searchId, setSearchId] = useState('');
    const [verificationResult, setVerificationResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [topVerified, setTopVerified] = useState([]);

    useEffect(() => {
        fetchTopVerified();
    }, []);

    const fetchTopVerified = async () => {
        try {
            const response = await getVerifiedInterns();
            setTopVerified(response.data.data || []);
        } catch (error) {
            console.error('Error fetching verified interns:', error);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        if (!searchId.trim()) {
            toast.error('Please enter a Registration ID or Reference ID');
            return;
        }

        setLoading(true);
        try {
            const response = await verifyIntern(searchId.trim());
            setVerificationResult(response.data.data);
        } catch (error) {
            if (error.response?.status === 404) {
                setVerificationResult({ notFound: true });
            } else {
                toast.error('Verification failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        const colors = {
            'Active': 'bg-green-50 text-green-600 border-green-200',
            'Completed': 'bg-blue-50 text-blue-600 border-blue-200',
            'Terminated': 'bg-red-50 text-red-600 border-red-200',
            'On Hold': 'bg-yellow-50 text-yellow-600 border-yellow-200',
            'Terminated (Terms Violation)': 'bg-red-50 text-red-600 border-red-200',
            'Attendance Report Pending': 'bg-yellow-50 text-yellow-600 border-yellow-200',
            'Report Generated': 'bg-blue-50 text-blue-600 border-blue-200',
            'Report Not Generated': 'bg-red-50 text-red-600 border-red-200',
            'Terminated (Internal Issue)': 'bg-red-50 text-red-600 border-red-200',
        };
        return colors[status] || colors.Active;
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-4">
                        <div className="w-16 h-16 rounded-lg bg-blue-600 flex items-center justify-center">
                            <Building2 className="w-10 h-10 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">NISH E SERVICE</h1>
                    <p className="text-lg text-gray-600">Internship Certificate Verification</p>
                    <p className="text-sm text-gray-500 mt-2">Verify the authenticity of internship certificates</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Search Form */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Verify Certificate</h2>
                        <form onSubmit={handleVerify} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Enter Registration ID or Reference ID
                                </label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        value={searchId}
                                        onChange={(e) => setSearchId(e.target.value)}
                                        placeholder="e.g., INT-2026-0001 or REF-12345"
                                        className="w-full bg-white border border-gray-300 rounded-md pl-10 pr-3 py-2 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 text-white font-medium px-5 py-2.5 rounded-md transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    <>
                                        <Search className="w-5 h-5" />
                                        Verify Certificate
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Verification Result */}
                    {verificationResult && (
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
                            {verificationResult.notFound ? (
                                <div className="text-center py-8">
                                    <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Certificate Not Found</h3>
                                    <p className="text-gray-600">
                                        No internship record found with ID: <span className="font-mono font-semibold">{searchId}</span>
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">
                                        Please check the ID and try again or contact NISH E SERVICE for assistance.
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-200">
                                        <CheckCircle className="w-12 h-12 text-green-500 flex-shrink-0" />
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                                Verified ✓
                                            </h3>
                                            <p className="text-gray-600">
                                                Valid certificate issued by NISH E SERVICE
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <p className="text-sm text-gray-500 mb-1">Intern Name</p>
                                            <p className="text-lg font-semibold text-gray-900">{verificationResult.name}</p>
                                        </div>
                                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <p className="text-sm text-gray-500 mb-1">Registration ID</p>
                                            <p className="text-lg font-mono font-semibold text-blue-600">
                                                {verificationResult.registerId}
                                            </p>
                                        </div>
                                        {verificationResult.referenceId && (
                                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                                <p className="text-sm text-blue-600 mb-1">Reference ID</p>
                                                <p className="text-lg font-mono font-semibold text-blue-800">
                                                    {verificationResult.referenceId}
                                                </p>
                                            </div>
                                        )}
                                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <p className="text-sm text-gray-500 mb-1">Status</p>
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(verificationResult.status)}`}>
                                                {verificationResult.status}
                                            </span>
                                        </div>
                                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <p className="text-sm text-gray-500 mb-1">Internship Period</p>
                                            <p className="text-base font-semibold text-gray-900">
                                                {formatDate(verificationResult.startDate)} - {formatDate(verificationResult.endDate)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Top Verified Students - Full Width at Bottom */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Award className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-semibold text-gray-900">Recently Verified Certificates</h2>
                        <span className="text-sm text-gray-500">(Top 5)</span>
                    </div>

                    {topVerified.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                            {topVerified.slice(0, 5).map((intern) => (
                                <div
                                    key={intern._id}
                                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all text-center"
                                >
                                    {intern.photoUrl ? (
                                        <img
                                            src={intern.photoUrl}
                                            alt={intern.name}
                                            className="w-16 h-16 mx-auto mb-3 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                                            {intern.name?.charAt(0)?.toUpperCase()}
                                        </div>
                                    )}
                                    <p className="font-semibold text-gray-900 truncate">{intern.name}</p>
                                    <p className="text-xs text-gray-500 font-mono mt-1 truncate">{intern.registerId}</p>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border mt-2 ${getStatusColor(intern.status)}`}>
                                        {intern.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-gray-500 py-8">No verified certificates to display</p>
                    )}
                </div>

                {/* Footer */}
                <div className="text-center mt-8 text-sm text-gray-500">
                    <p>© 2026 NISH E SERVICE. All rights reserved.</p>
                    <p className="mt-1">For inquiries, please contact our administration office.</p>
                </div>
            </div>
        </div>
    );
};

export default VerifyIntern;
