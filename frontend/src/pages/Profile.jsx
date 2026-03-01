import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ruler, Weight, Activity, Moon, Target, AlertTriangle, ArrowRight, ChevronRight } from 'lucide-react';

const Profile = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({
        height: '',
        weight: '',
        activityLevel: 'Moderate',
        sleepHours: '',
        goal: 'Maintain Weight',
        healthProblem: 'None'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('healthProfile', JSON.stringify(profile));
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-[#f1f5f9] py-8 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="card !p-0 overflow-hidden border-none shadow-2xl animate-fade-in">
                    <div className="gradient-bg p-8 text-center text-white">
                        <h1 className="text-3xl font-extrabold mb-2">Health Profile</h1>
                        <p className="opacity-90">Enter your daily metrics for accurate recommendations</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 md:p-12 bg-white">
                        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                            <div className="form-group">
                                <label>Height (cm)</label>
                                <div className="relative">
                                    <Ruler className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <input
                                        type="number"
                                        required
                                        className="pl-11"
                                        placeholder="e.g. 175"
                                        value={profile.height}
                                        onChange={(e) => setProfile({ ...profile, height: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Weight (kg)</label>
                                <div className="relative">
                                    <Weight className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <input
                                        type="number"
                                        required
                                        className="pl-11"
                                        placeholder="e.g. 70"
                                        value={profile.weight}
                                        onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Activity Level</label>
                                <div className="relative">
                                    <Activity className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <select
                                        className="pl-11"
                                        value={profile.activityLevel}
                                        onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value })}
                                    >
                                        <option value="Sedentary">Sedentary (Little/No exercise)</option>
                                        <option value="Moderate">Moderate (3-5 days/week)</option>
                                        <option value="Active">Active (6-7 days/week)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Sleep Hours</label>
                                <div className="relative">
                                    <Moon className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <input
                                        type="number"
                                        required
                                        className="pl-11"
                                        placeholder="e.g. 7"
                                        value={profile.sleepHours}
                                        onChange={(e) => setProfile({ ...profile, sleepHours: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Your Goal</label>
                                <div className="relative">
                                    <Target className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <select
                                        className="pl-11"
                                        value={profile.goal}
                                        onChange={(e) => setProfile({ ...profile, goal: e.target.value })}
                                    >
                                        <option value="Weight Loss">Weight Loss</option>
                                        <option value="Weight Gain">Weight Gain</option>
                                        <option value="Maintain Weight">Maintain Weight</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Health Condition</label>
                                <div className="relative">
                                    <AlertTriangle className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <select
                                        className="pl-11"
                                        value={profile.healthProblem}
                                        onChange={(e) => setProfile({ ...profile, healthProblem: e.target.value })}
                                    >
                                        <option value="None">None</option>
                                        <option value="Overweight">Overweight</option>
                                        <option value="Underweight">Underweight</option>
                                        <option value="Obesity">Obesity</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10">
                            <button type="submit" className="btn btn-primary w-full py-4 text-xl flex items-center justify-center gap-3">
                                Generate Recommendation <ArrowRight size={24} />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
