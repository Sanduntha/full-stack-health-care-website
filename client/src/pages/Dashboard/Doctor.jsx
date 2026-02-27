import React from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { Users, Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

const DoctorDashboard = () => {
    return (
        <DashboardLayout role="doctor">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Doctor's Portal</h1>
                <p className="text-gray-500">Manage your schedule and patient records.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                            <Users size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Patients</p>
                            <h3 className="text-2xl font-bold">1,234</h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Appointments</p>
                            <h3 className="text-2xl font-bold">42</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="p-6 border-b border-gray-50">
                    <h3 className="font-bold text-gray-900">Today's Appointments</h3>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-indigo-100 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Patient Name {i}</h4>
                                        <p className="text-sm text-gray-500">General Checkup • 10:00 AM</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg" title="Complete">
                                        <CheckCircle size={20} />
                                    </button>
                                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Cancel">
                                        <XCircle size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default DoctorDashboard;
