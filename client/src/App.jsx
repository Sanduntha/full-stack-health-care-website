import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';

import Doctors from './pages/Doctors';
import PatientDashboard from './pages/Dashboard/Patient';
import DoctorDashboard from './pages/Dashboard/Doctor';
import AdminDashboard from './pages/Dashboard/Admin';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Add more routes here later */}
                {/* Dashboard Routes */}
                <Route path="/dashboard/patient" element={<PatientDashboard />} />
                <Route path="/dashboard/doctor" element={<DoctorDashboard />} />
                <Route path="/dashboard/admin" element={<AdminDashboard />} />

                <Route path="*" element={<div className="p-10 text-center">404 Not Found</div>} />
            </Routes>
        </Router>
    );
}

export default App;
