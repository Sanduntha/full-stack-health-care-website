import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Search, MapPin, Star, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const doctors = [
    {
        id: 1,
        name: "Dr. Sarah Wilson",
        specialty: "Cardiologist",
        location: "New York, NY",
        rating: 4.9,
        reviews: 120,
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
        available: true
    },
    {
        id: 2,
        name: "Dr. James Chen",
        specialty: "Dermatologist",
        location: "San Francisco, CA",
        rating: 4.8,
        reviews: 85,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
        available: true
    },
    {
        id: 3,
        name: "Dr. Emily Parker",
        specialty: "Pediatrician",
        location: "Chicago, IL",
        rating: 5.0,
        reviews: 200,
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
        available: false
    },
    {
        id: 4,
        name: "Dr. Michael Brown",
        specialty: "Neurologist",
        location: "Seattle, WA",
        rating: 4.7,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300",
        available: true
    }
];

const Doctors = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [bookingSuccess, setBookingSuccess] = useState(false);

    const handleBook = (doctor) => {
        setSelectedDoctor(doctor);
        // Simulate API booking call or auth check
        setTimeout(() => {
            setBookingSuccess(true);
        }, 1000); // Fake delay
    };

    const closeBooking = () => {
        setSelectedDoctor(null);
        setBookingSuccess(false);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Specialist</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">Browse through our list of highly qualified doctors and book an appointment today.</p>
                </div>

                {/* Search Bar */}
                <div className="max-w-xl mx-auto mb-12 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-4 border border-gray-200 rounded-2xl focus:ring-primary-500 focus:border-primary-500 shadow-sm transition-all"
                        placeholder="Search by name or specialty..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Doctor Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {doctors.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.specialty.toLowerCase().includes(searchTerm.toLowerCase())).map((doctor, index) => (
                        <motion.div
                            key={doctor.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold ${doctor.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {doctor.available ? 'Available' : 'Booked'}
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-900">{doctor.name}</h3>
                                <p className="text-primary-600 font-medium text-sm mb-2">{doctor.specialty}</p>

                                <div className="flex items-center text-gray-500 text-xs mb-3">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    {doctor.location}
                                </div>

                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
                                        <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                                        <span className="text-xs font-bold text-gray-700">{doctor.rating}</span>
                                        <span className="text-xs text-gray-400 ml-1">({doctor.reviews})</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleBook(doctor)}
                                    disabled={!doctor.available}
                                    className={`w-full flex items-center justify-center py-2.5 rounded-xl text-white text-sm font-semibold transition-colors ${doctor.available ? 'bg-gray-900 hover:bg-primary-600 cursor-pointer' : 'bg-gray-300 cursor-not-allowed'}`}
                                >
                                    <Calendar className="w-4 h-4 mr-2" />
                                    {doctor.available ? 'Book now' : 'Unavailable'}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Booking Modal (Simplified) */}
            {selectedDoctor && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-fade-in">
                        {!bookingSuccess ? (
                            <>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Confirm Booking</h3>
                                <p className="text-gray-500 mb-6">Book an appointment with <br /><span className="font-bold text-primary-600">{selectedDoctor.name}</span>?</p>
                                <div className="space-y-3">
                                    <button className="w-full py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 animate-pulse">
                                        Processing...
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Calendar className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
                                <p className="text-gray-500 mb-6">You have successfully booked an appointment.</p>
                                <button onClick={closeBooking} className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800">
                                    Done
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Doctors;
