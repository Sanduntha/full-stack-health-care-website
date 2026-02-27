import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <div className="w-10 h-10 bg-gradient-to-tr from-primary-600 to-secondary-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                            <Rocket size={24} />
                        </div>
                        <span className="font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                            MediConnect
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Home</Link>
                        <Link to="/doctors" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Find Doctors</Link>
                        <Link to="/about" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">About Us</Link>
                        <div className="flex items-center space-x-4 ml-4">
                            <Link to="/login" className="text-gray-900 font-semibold hover:text-primary-600 transition-colors">Login</Link>
                            <Link to="/signup" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                                Get Started
                            </Link>
                        </div>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 absolute w-full">
                    <div className="px-4 pt-4 pb-6 space-y-3">
                        <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg">Home</Link>
                        <Link to="/doctors" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg">Find Doctors</Link>
                        <Link to="/about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg">About Us</Link>
                        <Link to="/login" className="block w-full text-center px-3 py-3 text-base font-semibold text-primary-600 border border-primary-100 rounded-lg mt-4">Login</Link>
                        <Link to="/signup" className="block w-full text-center px-3 py-3 text-base font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-md">Sign Up</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
