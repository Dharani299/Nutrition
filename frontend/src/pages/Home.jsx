import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, CheckCircle, Smartphone, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="glass sticky top-0 z-50 py-4">
                <div className="container flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Activity className="text-primary w-8 h-8" />
                        <span className="text-xl font-bold gradient-text">NutriRecommend</span>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/login" className="btn btn-outline">Login</Link>
                        <Link to="/signup" className="btn btn-primary">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 gradient-bg text-white">
                <div className="container grid md:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                            Fuel Your Life With <br />
                            <span className="text-accent">Precision Nutrition</span>
                        </h1>
                        <p className="text-xl mb-8 opacity-90">
                            Get personalized diet recommendations based on your unique lifestyle, BMI, and activity level. Powered by science, tailored for you.
                        </p>
                        <Link to="/signup" className="btn btn-primary bg-white text-primary hover:bg-opacity-90 px-8 py-4 text-lg">
                            Start Your Journey <ArrowRight />
                        </Link>
                    </div>
                    <div className="hidden md:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="card glass p-8 text-text-main">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white">
                                    <Zap />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">Rule-Based Engine</h3>
                                    <p className="text-sm opacity-80 text-white">Instant accurate calculations</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {[
                                    'Calculate BMI & BMR',
                                    'Activity Level Analysis',
                                    'Goal-Oriented Calorie Tracking',
                                    'Personalized Meal Plans'
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-white">
                                        <CheckCircle className="text-accent w-5 h-5" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-white">
                <div className="container">
                    <h2 className="text-3xl font-bold text-center mb-16">Why NutriRecommend?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="card text-center hover:transform hover:-translate-y-2 transition-transform">
                            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-primary flex items-center justify-center mx-auto mb-6">
                                <Activity size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Lifestyle Focused</h3>
                            <p className="text-text-muted">We don't just look at weight. We look at your activity, sleep, and daily habits.</p>
                        </div>
                        <div className="card text-center hover:transform hover:-translate-y-2 transition-transform">
                            <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-6">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Instant Insights</h3>
                            <p className="text-text-muted">Our rule-based engine provides lightning-fast diet recommendations in seconds.</p>
                        </div>
                        <div className="card text-center hover:transform hover:-translate-y-2 transition-transform">
                            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-accent flex items-center justify-center mx-auto mb-6">
                                <Smartphone size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Modern UX</h3>
                            <p className="text-text-muted">Beautifully designed dashboard to track your health progress effortlessly.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-gray-900 text-white opacity-90">
                <div className="container text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Activity className="text-primary w-6 h-6" />
                        <span className="text-xl font-bold">NutriRecommend</span>
                    </div>
                    <p>© 2026 Nutrition Recommendation Engine. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
