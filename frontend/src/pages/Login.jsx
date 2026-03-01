import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Activity, ShieldCheck } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('user', JSON.stringify({ email: formData.email, name: 'User', isAuthenticated: true }));
        navigate('/dashboard');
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
                    Welcome Back
                </h2>
                <p className="mt-2 text-center text-sm text-text-muted">
                    Sign in to your NutriRecommend account
                </p>
            </div>

            <div className="mt-8 mx-auto w-full max-w-md">
                <div className="bg-white py-12 px-8 shadow-2xl rounded-2xl animate-fade-in" style={{ border: '1px solid #f3f4f6' }}>
                    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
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
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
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

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <input id="remember" type="checkbox" style={{ width: '16px', height: '16px' }} />
                                <label htmlFor="remember" className="text-sm text-text-muted">Remember me</label>
                            </div>
                            <span className="text-sm font-semibold text-primary cursor-pointer">Forgot?</span>
                        </div>

                        <button type="submit" className="btn btn-primary w-full shadow-lg" style={{ padding: '12px' }}>
                            Sign In <ArrowRight size={20} />
                        </button>
                    </form>

                    <div className="mt-8 text-center pt-6" style={{ borderTop: '1px solid #e2e8f0' }}>
                        <div className="flex justify-center gap-2 items-center text-xs text-text-muted">
                            <ShieldCheck size={16} className="text-success" />
                            <span>Verified Medical Calculations</span>
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-text-muted">
                    New to NutriRecommend?{' '}
                    <Link to="/signup" className="font-bold text-primary" style={{ textDecoration: 'underline' }}>
                        Create an account for free
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
