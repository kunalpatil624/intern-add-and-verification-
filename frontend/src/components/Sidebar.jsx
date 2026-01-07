import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    UserPlus,
    Building2,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, onToggle }) => {
    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/interns', label: 'All Interns', icon: Users },
        { path: '/add-intern', label: 'Add Intern', icon: UserPlus },
    ];

    return (
        <aside
            className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 
                  transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-20'}`}
        >
            {/* Logo */}
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className={`flex items-center gap-3 ${!isOpen && 'justify-center w-full'}`}>
                    <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-white" />
                    </div>
                    {isOpen && (
                        <div>
                            <h1 className="font-bold text-base text-gray-900">NISH E SERVICE</h1>
                            <p className="text-xs text-gray-500">Intern Management</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Toggle Button */}
            <button
                onClick={onToggle}
                className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-blue-600 
                   flex items-center justify-center shadow-md hover:bg-blue-700 
                   transition-colors"
            >
                {isOpen ? (
                    <ChevronLeft className="w-4 h-4 text-white" />
                ) : (
                    <ChevronRight className="w-4 h-4 text-white" />
                )}
            </button>

            {/* Navigation */}
            <nav className="p-4 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `w-full flex items-center gap-3 px-4 py-3 rounded-lg 
                         transition-colors group
                         ${isActive
                                    ? 'bg-blue-50 border border-blue-200 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }
                         ${!isOpen && 'justify-center px-0'}`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon className="w-5 h-5" />
                                    {isOpen && (
                                        <span className="font-medium">
                                            {item.label}
                                        </span>
                                    )}
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Footer */}
            {isOpen && (
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-600 text-center">
                            © 2026 NISH E SERVICE
                        </p>
                        <p className="text-xs text-gray-400 text-center mt-1">
                            Admin Dashboard v1.0
                        </p>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
