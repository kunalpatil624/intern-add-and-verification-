import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users,
    UserCheck,
    Award,
    TrendingUp,
    Calendar,
    Briefcase,
    ArrowRight
} from 'lucide-react';
import { getInterns, getDashboardStats } from '../services/api';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
    const navigate = useNavigate();
    const [interns, setInterns] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [internsRes, statsRes] = await Promise.all([
                getInterns(),
                getDashboardStats()
            ]);
            setInterns(internsRes.data.data || []);
            setStats(statsRes.data.data || null);
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Failed to load data. Please check if the server is running.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="w-12 h-12 border-4 border-gray-200 rounded-full animate-spin border-t-blue-600" />
            </div>
        );
    }

    const statCards = [
        {
            title: 'Total Interns',
            value: stats?.totalInterns || 0,
            icon: Users,
            color: 'blue',
        },
        {
            title: 'Active Interns',
            value: stats?.activeInterns || 0,
            icon: UserCheck,
            color: 'green',
        },
        {
            title: 'Completed',
            value: stats?.completedInterns || 0,
            icon: TrendingUp,
            color: 'purple',
        },
        {
            title: 'Certificates Issued',
            value: stats?.certificatesIssued || 0,
            icon: Award,
            color: 'orange',
        },
    ];

    const getIconColor = (color) => {
        const colors = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600',
        };
        return colors[color] || colors.blue;
    };

    const recentInterns = interns?.slice(0, 5) || [];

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

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.title} className="card p-5">
                            <div className={`w-12 h-12 rounded-lg ${getIconColor(stat.color)} 
                            flex items-center justify-center mb-4`}>
                                <Icon className="w-6 h-6" />
                            </div>
                            <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.title}</p>
                        </div>
                    );
                })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Interns */}
                <div className="lg:col-span-2 card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Recent Interns</h2>
                            <p className="text-sm text-gray-500">Latest additions to the team</p>
                        </div>
                        <button
                            onClick={() => navigate('/interns')}
                            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 
                       transition-colors font-medium"
                        >
                            View All
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {recentInterns.length > 0 ? (
                        <div className="space-y-3">
                            {recentInterns.map((intern) => (
                                <div
                                    key={intern._id}
                                    className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 
                           hover:bg-gray-100 transition-colors border border-gray-100"
                                >
                                    <div className="w-12 h-12 rounded-lg bg-blue-600 
                                flex items-center justify-center text-white font-bold">
                                        {intern.name?.charAt(0)?.toUpperCase() || 'I'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-900 truncate">{intern.name}</h3>
                                        <p className="text-sm text-gray-500 truncate">{intern.role}</p>
                                    </div>
                                    <div className="hidden sm:block text-right">
                                        <p className="text-sm text-gray-700">{intern.department}</p>
                                        <p className="text-xs text-gray-400">{intern.registerId}</p>
                                    </div>
                                    <span className={getStatusBadge(intern.status)}>
                                        {intern.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">No interns registered yet</p>
                            <p className="text-sm text-gray-400">Add your first intern to get started</p>
                        </div>
                    )}
                </div>

                {/* Quick Stats Sidebar */}
                <div className="space-y-6">
                    {/* Department Distribution */}
                    <div className="card p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Briefcase className="w-5 h-5 text-blue-600" />
                            <h3 className="font-semibold text-gray-900">By Department</h3>
                        </div>
                        {stats?.departmentStats?.length > 0 ? (
                            <div className="space-y-3">
                                {stats.departmentStats.slice(0, 5).map((dept, index) => (
                                    <div key={dept._id || index} className="flex items-center justify-between">
                                        <span className="text-sm text-gray-700">{dept._id || 'Unknown'}</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-blue-600 rounded-full"
                                                    style={{
                                                        width: `${(dept.count / (stats.totalInterns || 1)) * 100}%`
                                                    }}
                                                />
                                            </div>
                                            <span className="text-sm font-medium text-gray-900">{dept.count}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-400 text-center py-4">No data available</p>
                        )}
                    </div>

                    {/* Upcoming End Dates */}
                    <div className="card p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Calendar className="w-5 h-5 text-orange-600" />
                            <h3 className="font-semibold text-gray-900">Ending Soon</h3>
                        </div>
                        {interns?.filter(i => i.status === 'Active')
                            .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
                            .slice(0, 4)
                            .map((intern) => (
                                <div
                                    key={intern._id}
                                    className="flex items-center justify-between py-2 border-b border-gray-100 
                           last:border-0"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-orange-500" />
                                        <span className="text-sm text-gray-700">{intern.name}</span>
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        {formatDate(intern.endDate)}
                                    </span>
                                </div>
                            )) || (
                                <p className="text-sm text-gray-400 text-center py-4">No upcoming end dates</p>
                            )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
