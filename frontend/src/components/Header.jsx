import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Search, Bell, Menu, LogOut } from 'lucide-react';

const Header = ({ sidebarOpen, onToggleSidebar }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const getTitle = () => {
        if (location.pathname === '/dashboard') return 'Dashboard Overview';
        if (location.pathname === '/interns') return 'Intern Directory';
        if (location.pathname === '/add-intern') return 'Add New Intern';
        if (location.pathname.includes('/edit-intern')) return 'Edit Intern';
        return 'Dashboard';
    };

    const getSubtitle = () => {
        if (location.pathname === '/dashboard') return "Welcome back! Here's your intern management overview.";
        if (location.pathname === '/interns') return 'View and manage all registered interns.';
        if (location.pathname === '/add-intern') return 'Fill in the details to register a new intern.';
        if (location.pathname.includes('/edit-intern')) return 'Update the intern information.';
        return '';
    };

    const showAddButton = location.pathname !== '/add-intern' && !location.pathname.includes('/edit-intern');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('admin');
        navigate('/login');
    };

    return (
        <header className={`fixed top-0 right-0 z-40 transition-all duration-300 
                       ${sidebarOpen ? 'left-64' : 'left-20'}`}>
            <div className="bg-white m-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between px-6 py-4">
                    {/* Left Section */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onToggleSidebar}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
                        >
                            <Menu className="w-5 h-5 text-gray-700" />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">{getTitle()}</h1>
                            <p className="text-sm text-gray-500">{getSubtitle()}</p>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-4">
                        {/* Search Bar */}
                        <div className="hidden md:flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-2 
                          border border-gray-200 focus-within:border-blue-500 
                          transition-colors">
                            <Search className="w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search interns..."
                                className="bg-transparent border-none outline-none text-sm text-gray-900 
                         placeholder-gray-400 w-48"
                            />
                        </div>

                        {/* Notifications */}
                        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                            <Bell className="w-5 h-5 text-gray-700" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                        </button>

                        {/* Add Button */}
                        {showAddButton && (
                            <button
                                onClick={() => navigate('/add-intern')}
                                className="btn-primary flex items-center gap-2 !px-4 !py-2"
                            >
                                <Plus className="w-4 h-4" />
                                <span className="hidden sm:inline">Add Intern</span>
                            </button>
                        )}

                        {/* Profile */}
                        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                            <div className="w-10 h-10 rounded-lg bg-blue-600 
                            flex items-center justify-center text-white font-bold">
                                AD
                            </div>
                            <div className="hidden lg:block">
                                <p className="text-sm font-medium text-gray-900">Admin</p>
                                <p className="text-xs text-gray-500">Administrator</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 rounded-lg hover:bg-red-50 hover:text-red-600 
                                transition-colors text-gray-600"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
