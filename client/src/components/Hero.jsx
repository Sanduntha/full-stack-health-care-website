import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative overflow-hidden bg-white pt-24 pb-16 lg:pb-32">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] bg-primary-100/40 rounded-full blur-3xl opacity-60 animate-pulse"></div>
                <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-secondary-100/40 rounded-full blur-3xl opacity-60"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0"
                >
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-6 border border-primary-100 shadow-sm">
                        <span className="flex h-2 w-2 rounded-full bg-primary-600 mr-2"></span>
                        Seamless Healthcare Experience
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6">
                        Your Health, <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500">
                            Simplified.
                        </span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        Book appointments with top doctors, manage your health records, and take control of your well-being with our smart platform.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link to="/doctors" className="flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-primary-600 hover:bg-primary-700 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                            <Search className="w-5 h-5 mr-2" />
                            Find a Doctor
                        </Link>
                        <Link to="/doctors" className="flex items-center justify-center px-8 py-4 border border-gray-200 text-lg font-bold rounded-2xl text-gray-700 bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <Calendar className="w-5 h-5 mr-2" />
                            Book Appointment
                        </Link>
                    </div>

                    <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-gray-400">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-secondary-500" />
                            <span className="text-sm font-medium">Verified Doctors</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-secondary-500" />
                            <span className="text-sm font-medium">Instant Booking</span>
                        </div>
                    </div>
                </motion.div>

                {/* Image/Visual Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="lg:w-1/2 relative"
                >
                    <div className="relative w-full aspect-square max-w-md mx-auto lg:max-w-full">
                        {/* Main Image */}
                        <div className="absolute inset-0 bg-primary-600 rounded-[2.5rem] rotate-6 opacity-20 blur-xl"></div>
                        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/50 h-full">
                            <img
                                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800&h=800"
                                alt="Professional Doctor"
                                className="w-full h-full object-cover"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>

                        {/* Floating Data Card 1 */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-8 -left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50"
                        >
                            <div className="flex items-center gap-3">
                                <div className="bg-green-100 p-2.5 rounded-full text-green-600">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Verified</p>
                                    <p className="text-sm font-bold text-gray-900">100% Specialist Doctors</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Data Card 2 */}
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-8 -right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-primary-100 p-3 rounded-xl text-primary-600">
                                    <Calendar className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">24/7</p>
                                    <p className="text-xs text-gray-500 font-medium">Instant Booking</p>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
