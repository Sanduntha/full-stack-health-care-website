import React from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const AdminDashboard = () => {
    return (
        <DashboardLayout role="admin">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">System Administration</h1>
            </div>

            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 border-dashed">
                <p className="text-gray-400">Admin analytics and user management modules coming soon.</p>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
