import React from 'react';
import Navbar from '../components/Navbar';
import { Shield, Heart, Users, Award } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">About MediConnect</h1>
                    <p className="text-xl text-gray-500 max-w-3xl mx-auto">
                        Your trusted partner in digital healthcare, connecting patients with top-tier medical professionals seamlessly.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600&h=400"
                            alt="Medical Team"
                            className="rounded-3xl shadow-2xl"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            We aim to revolutionize the healthcare appointment scheduling process by providing a centralized, user-friendly platform. We bridge the gap between doctors and patients, reducing wait times and improving healthcare accessibility.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Shield size={24} /></div>
                                <span className="font-semibold text-gray-700">Secure Data</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 rounded-lg text-green-600"><Heart size={24} /></div>
                                <span className="font-semibold text-gray-700">Patient First</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><Users size={24} /></div>
                                <span className="font-semibold text-gray-700">Top Doctors</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-100 rounded-lg text-orange-600"><Award size={24} /></div>
                                <span className="font-semibold text-gray-700">Certified Service</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
