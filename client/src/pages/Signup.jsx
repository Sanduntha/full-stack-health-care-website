import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, User, Stethoscope, UserCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';

const Signup = () => {
    const [role, setRole] = useState('patient'); // patient | doctor
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role }),
            });

            const data = await response.json();

            if (response.ok) {
                alert('Account created! Please log in.');
                // In a real app, you might auto-login or redirect
                window.location.href = '/login';
            } else {
                console.error("Signup Failed:", data);
                alert(`Signup Failed: ${data.message || 'Unknown error'}\n\nHint: Is MySQL running?`);
            }
        } catch (error) {
            console.error("Signup Network Error:", error);
            alert('Connection Error: Cannot reach the server.\n\n1. Check if server is running on port 5000.\n2. Check if MySQL is running.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <div className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                {/* Background Orbs */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-primary-200/20 rounded-full blur-3xl opacity-40"></div>
                    <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-secondary-200/30 rounded-full blur-3xl opacity-40"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-md w-full px-8 py-10 bg-white shadow-2xl rounded-3xl relative z-10 border border-gray-100"
                >
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create Account</h2>
                        <p className="mt-2 text-sm text-gray-500">Join MediConnect today</p>
                    </div>

                    {/* Role Switcher */}
                    <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
                        <button
                            onClick={() => setRole('patient')}
                            className={`flex-1 flex items-center justify-center py-2 text-sm font-semibold rounded-lg transition-all ${role === 'patient' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <UserCircle className="w-4 h-4 mr-2" />
                            Patient
                        </button>
                        <button
                            onClick={() => setRole('doctor')}
                            className={`flex-1 flex items-center justify-center py-2 text-sm font-semibold rounded-lg transition-all ${role === 'doctor' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Stethoscope className="w-4 h-4 mr-2" />
                            Doctor
                        </button>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 pl-1">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 transition-colors bg-gray-50 focus:bg-white"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 pl-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 transition-colors bg-gray-50 focus:bg-white"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 pl-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 transition-colors bg-gray-50 focus:bg-white"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input type="checkbox" required className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
                            <label className="ml-2 text-xs text-gray-500">
                                I agree to the <a href="#" className="text-primary-600 hover:underline">Terms of Service</a> and <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all hover:-translate-y-0.5"
                        >
                            Create Account
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-gray-500">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-primary-600 hover:text-primary-500">
                            Sign In
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
