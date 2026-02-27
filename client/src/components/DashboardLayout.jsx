import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Settings, LogOut, ChevronRight } from 'lucide-react';

const DashboardLayout = ({ children, role = 'patient' }) => {
    const location = useLocation();

    const links = {
        patient: [
            { name: 'Dashboard', path: '/dashboard/patient', icon: LayoutDashboard },
            { name: 'My Appointments', path: '/dashboard/patient/appointments', icon: Calendar },
            { name: 'Settings', path: '/dashboard/patient/settings', icon: Settings },
        ],
        doctor: [
            { name: 'Dashboard', path: '/dashboard/doctor', icon: LayoutDashboard },
            { name: 'Appointments', path: '/dashboard/doctor/appointments', icon: Calendar },
            { name: 'My Patients', path: '/dashboard/doctor/patients', icon: Users },
            { name: 'Settings', path: '/dashboard/doctor/settings', icon: Settings },
        ],
        admin: [
            { name: 'Overview', path: '/dashboard/admin', icon: LayoutDashboard },
            { name: 'Doctors', path: '/dashboard/admin/doctors', icon: Users },
            { name: 'Users', path: '/dashboard/admin/users', icon: Users },
            { name: 'Settings', path: '/dashboard/admin/settings', icon: Settings },
        ]
    };

    const currentLinks = links[role] || links.patient;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col fixed h-full z-10">
                <div className="h-20 flex items-center px-8 border-b border-gray-50">
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
                        MediConnect
                    </span>
                    <span className="ml-2 px-2 py-0.5 rounded-md bg-gray-100 text-xs text-gray-500 uppercase font-bold tracking-wider">
                        {role}
                    </span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    {currentLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${isActive
                                        ? 'bg-primary-50 text-primary-600'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                                {link.name}
                                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-primary-400" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-50">
                    <button className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-8">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
