import React from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { Calendar, Clock, MapPin, Search } from 'lucide-react';

const appointments = [
    {
        id: 1,
        doctor: "Dr. Sarah Wilson",
        specialty: "Cardiologist",
        date: "2024-03-20",
        time: "10:00 AM",
        location: "New York, NY",
        status: "Upcoming"
    },
    {
        id: 2,
        doctor: "Dr. James Chen",
        specialty: "Dermatologist",
        date: "2024-03-25",
        time: "2:30 PM",
        location: "San Francisco, CA",
        status: "Pending"
    }
];

const PatientDashboard = () => {
    return (
        <DashboardLayout role="patient">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, John 👋</h1>
                <p className="text-gray-500">Here's what's happening with your health appointments.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-lg shadow-primary-200">
                    <p className="text-primary-100 font-medium mb-1">Upcoming Appointments</p>
                    <h3 className="text-3xl font-bold">02</h3>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <p className="text-gray-500 font-medium mb-1">Past Visits</p>
                    <h3 className="text-3xl font-bold text-gray-900">12</h3>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <p className="text-gray-500 font-medium mb-1">Total Spent</p>
                    <h3 className="text-3xl font-bold text-gray-900">$450</h3>
                </div>
            </div>

            {/* Appointment List */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-900">Upcoming Appointments</h2>
                    <button className="text-primary-600 font-medium text-sm hover:text-primary-700">View All</button>
                </div>

                <div className="divide-y divide-gray-50">
                    {appointments.map((apt) => (
                        <div key={apt.id} className="p-6 hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xl">
                                    {apt.doctor.charAt(4)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{apt.doctor}</h4>
                                    <p className="text-sm text-gray-500">{apt.specialty}</p>
                                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                                        <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {apt.date}</span>
                                        <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {apt.time}</span>
                                        <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {apt.location}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${apt.status === 'Upcoming' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {apt.status}
                                </span>
                                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold hover:bg-gray-50">
                                    Reschedule
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientDashboard;
