import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Activity, Calendar, Users, ShieldCheck } from 'lucide-react';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        age: '',
        gender: 'Male'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('user', JSON.stringify({ ...formData, isAuthenticated: true }));
        navigate('/profile');
    };

    return (
        <div className="bg-main flex flex-col justify-center py-12 px-4" style={{ minHeight: '100vh' }}>
            <div className="mx-auto w-full max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="bg-primary rounded-2xl flex items-center justify-center shadow-blue-200" style={{ width: '64px', height: '64px' }}>
                        <Activity className="text-white" size={40} />
                    </div>
                </div>
                <h2 className="text-center text-3xl font-extrabold text-text-main tracking-tight">
                    Start Your Journey
                </h2>
                <p className="mt-2 text-center text-sm text-text-muted">
                    Create your health profile in minutes
                </p>
            </div>

            <div className="mt-8 mx-auto w-full max-w-lg">
                <div className="bg-white py-12 px-8 shadow-2xl rounded-2xl animate-fade-in" style={{ border: '1px solid #f3f4f6' }}>
                    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="text-sm font-semibold text-text-main mb-2 block">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-text-muted pointer-events-none" size={20} />
                                <input
                                    type="text"
                                    required
                                    className="form-input"
                                    style={{ paddingLeft: '44px' }}
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-text-main mb-2 block">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-text-muted pointer-events-none" size={20} />
                                <input
                                    type="email"
                                    required
                                    className="form-input"
                                    style={{ paddingLeft: '44px' }}
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid-cols-2 grid gap-4">
                            <div>
                                <label className="text-sm font-semibold text-text-main mb-2 block">
                                    Age
                                </label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-3 text-text-muted pointer-events-none" size={20} />
                                    <input
                                        type="number"
                                        required
                                        className="form-input"
                                        style={{ paddingLeft: '44px' }}
                                        placeholder="25"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-text-main mb-2 block">
                                    Gender
                                </label>
                                <div className="relative">
                                    <Users className="absolute left-3 top-3 text-text-muted pointer-events-none" size={20} />
                                    <select
                                        className="form-input"
                                        style={{ paddingLeft: '44px' }}
                                        value={formData.gender}
                                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-text-main mb-2 block">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-text-muted pointer-events-none" size={20} />
                                <input
                                    type="password"
                                    required
                                    className="form-input"
                                    style={{ paddingLeft: '44px' }}
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full shadow-lg" style={{ padding: '14px' }}>
                            Create Account <ArrowRight size={24} />
                        </button>
                    </form>

                    <div className="mt-8 text-center pt-6" style={{ borderTop: '1px solid #e2e8f0' }}>
                        <div className="flex justify-center gap-4 items-center text-xs text-text-muted">
                            <ShieldCheck size={16} className="text-success" />
                            <span>Privacy Guaranteed</span>
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-text-muted">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-primary" style={{ textDecoration: 'underline' }}>
                        Log in here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
