import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

const Home = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-primary-100">
            <Navbar />
            <Hero />

            {/* Features Section */}
            <section className="py-24 bg-gray-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Why Choose MediConnect?</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">Experience the future of healthcare with our cutting-edge features designed for your comfort.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            {
                                title: "Instant Appointments",
                                desc: "Book slots in real-time without the wait.",
                                img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=400&h=300",
                                color: "bg-blue-100 text-blue-600"
                            },
                            {
                                title: "Expert Doctors",
                                desc: "Access a network of top-tier specialists.",
                                img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=300",
                                color: "bg-purple-100 text-purple-600"
                            },
                            {
                                title: "Digital Records",
                                desc: "Securely store and access your medical history.",
                                img: "https://images.unsplash.com/photo-1576091160550-217358c7db81?auto=format&fit=crop&q=80&w=400&h=300",
                                color: "bg-pink-100 text-pink-600"
                            }
                        ].map((feature, i) => (
                            <div key={i} className="bg-white rounded-3xl p-4 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                                <div className="h-48 rounded-2xl overflow-hidden mb-6 relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
                                    <img src={feature.img} alt={feature.title} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute bottom-4 left-4 z-20">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold bg-white/90 ${feature.color.split(' ')[1]}`}>
                                            Feature {i + 1}
                                        </span>
                                    </div>
                                </div>
                                <div className="px-2 pb-4">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-gray-500">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to prioritize your health?</h2>
                    <p className="text-xl text-primary-100 mb-10">Join thousands of patients who trust MediConnect for their healthcare needs.</p>
                    <a href="/signup" className="inline-block bg-white text-primary-600 px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:bg-gray-50 hover:scale-105 transition-all">
                        Get Started Now
                    </a>
                </div>
            </section>

            <div className="py-12 bg-gray-900 text-center text-gray-400 border-t border-gray-800">
                <div className="flex justify-center gap-8 mb-8">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>
                <p>&copy; 2025 Smart Healthcare Appointment System. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Home;
