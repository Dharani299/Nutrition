import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Activity,
    TrendingUp,
    Zap,
    Droplets,
    Moon,
    Clock,
    PieChart as PieChartIcon,
    BarChart as BarChartIcon,
    CheckCircle2,
    AlertCircle,
    RefreshCw,
    Loader2,
    LogOut,
    Database,
    ArrowRight,
    ClipboardList
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie
} from 'recharts';

const Dashboard = () => {
    const navigate = useNavigate();
    const [etlStep, setEtlStep] = useState('extract'); // extract, transform, load
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);

    const profile = JSON.parse(localStorage.getItem('healthProfile') || '{}');
    const user = JSON.parse(localStorage.getItem('user') || '{"name": "User"}');

    const handleTransform = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8000/recommend', {
                ...profile,
                height: parseFloat(profile.height),
                weight: parseFloat(profile.weight),
                sleepHours: parseFloat(profile.sleepHours),
                name: user.name,
                age: parseInt(user.age || 25),
                gender: user.gender || 'Male'
            });
            setData(response.data);
            setEtlStep('transform');
        } catch (error) {
            console.error('Error in ETL Transformation:', error);
            // Fallback for demo
            const heightM = (profile.height || 170) / 100;
            const weight = profile.weight || 70;
            const bmi = (weight / (heightM * heightM)).toFixed(1);
            setData({
                summary: {
                    bmi,
                    bmiCategory: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : "Overweight",
                    bmiColor: bmi < 18.5 ? "#3b82f6" : bmi < 25 ? "#10b981" : "#f59e0b",
                    bmr: 1800,
                    tdee: 2500,
                    water: 2.5
                },
                diet: {
                    type: "Balanced Diet",
                    description: "Maintain a healthy mix of carbohydrates, proteins, and fats.",
                    meals: {
                        Breakfast: { items: "Oatmeal", quantity: "250g", time: "8:00 AM" },
                        Lunch: { items: "Chicken Salad", quantity: "400g", time: "1:30 PM" },
                        Dinner: { items: "Grilled Fish", quantity: "350g", time: "8:00 PM" },
                        Snacks: { items: "Nuts", quantity: "50g", time: "4:30 PM" }
                    }
                },
                tips: { sleep: "Get 8h sleep", general: "Stay hydrated" }
            });
            setEtlStep('transform');
        } finally {
            setTimeout(() => setLoading(false), 800);
        }
    };

    const handleLoad = () => {
        setLoading(true);
        setTimeout(() => {
            setEtlStep('load');
            setLoading(false);
        }, 800);
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('healthProfile');
        navigate('/login');
    };

    const chartData = data ? [
        { name: 'BMR', value: data.summary.bmr, fill: '#2563eb' },
        { name: 'Daily Needs', value: data.summary.tdee, fill: '#0f172a' },
    ] : [];

    const bmiStats = [
        { name: 'Underweight', value: 18.5 },
        { name: 'Normal', value: 6.5 },
        { name: 'Overweight', value: 5 },
        { name: 'Obese', value: 10 },
    ];

    return (
        <div className="min-h-screen bg-[#f1f5f9] pb-12">
            {/* Header */}
            <nav className="glass py-4 mb-8 sticky top-0 z-50">
                <div className="container flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Activity className="text-primary w-8 h-8" />
                        <span className="text-xl font-bold gradient-text">NutriRecommend</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <span className="text-white hidden md:block">Hi, <strong>{user.name}</strong></span>
                            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                                {user.name ? user.name[0] : 'U'}
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-gray-300 hover:text-danger font-semibold transition-colors"
                        >
                            <LogOut size={18} />
                            <span className="hidden md:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </nav>

            <div className="container">
                {/* ETL Stepper */}
                <div className="flex justify-between max-w-2xl mx-auto mb-12">
                    {['extract', 'transform', 'load'].map((step, idx) => (
                        <div key={step} className="flex items-center">
                            <div className={`flex flex-col items-center ${etlStep === step ? 'text-primary' : 'text-gray-400'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-bold mb-2 ${etlStep === step ? 'border-primary bg-blue-50' : 'border-gray-300'}`}>
                                    {idx + 1}
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider">{step}</span>
                            </div>
                            {idx < 2 && <div className="w-16 h-0.5 bg-gray-300 mx-4 mt-[-20px]" />}
                        </div>
                    ))}
                </div>

                {etlStep === 'extract' && (
                    <div className="animate-fade-in max-w-4xl mx-auto">
                        <div className="card text-center mb-8">
                            <ClipboardList className="w-16 h-16 text-primary mx-auto mb-6" />
                            <h2 className="text-3xl font-bold mb-4">Stage 1: Data Extraction</h2>
                            <p className="text-text-muted mb-8">Raw health profile data successfully extracted from storage.</p>

                            <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-10">
                                {Object.entries(profile).map(([key, val]) => (
                                    <div key={key} className="p-4 bg-gray-50 rounded border border-gray-100">
                                        <span className="text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</span>
                                        <p className="text-lg font-bold text-secondary">{val}</p>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleTransform}
                                disabled={loading}
                                className="btn btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : <><Database size={20} /> Transform Data (Run ETL Logic) <ArrowRight size={20} /></>}
                            </button>
                        </div>
                    </div>
                )}

                {etlStep === 'transform' && data && (
                    <div className="animate-fade-in">
                        <div className="card text-center mb-8 bg-blue-50 border-blue-100">
                            <h2 className="text-2xl font-bold mb-2">Stage 2: Transformation Complete</h2>
                            <p className="text-text-muted">BMI, BMR, and Daily Calorie Needs have been calculated.</p>
                        </div>

                        <div className="grid md:grid-cols-4 gap-6 mb-8">
                            <div className="card text-center">
                                <span className="text-xs font-bold text-gray-400 uppercase">BMI</span>
                                <h3 className="text-4xl font-black my-2" style={{ color: data.summary.bmiColor }}>{data.summary.bmi}</h3>
                                <p className="font-bold text-sm text-gray-500">{data.summary.bmiCategory}</p>
                            </div>
                            <div className="card text-center">
                                <span className="text-xs font-bold text-gray-400 uppercase">BMR</span>
                                <h3 className="text-4xl font-black my-2 text-secondary">{data.summary.bmr}</h3>
                                <p className="font-bold text-sm text-gray-500">kcal/day</p>
                            </div>
                            <div className="card text-center">
                                <span className="text-xs font-bold text-gray-400 uppercase">Daily Needs</span>
                                <h3 className="text-4xl font-black my-2 text-primary">{data.summary.tdee}</h3>
                                <p className="font-bold text-sm text-gray-500">kcal/day</p>
                            </div>
                            <div className="card text-center">
                                <span className="text-xs font-bold text-gray-400 uppercase">Water</span>
                                <h3 className="text-4xl font-black my-2 text-accent">{data.summary.water}L</h3>
                                <p className="font-bold text-sm text-gray-500">Daily Intake</p>
                            </div>
                        </div>

                        <div className="card mb-8">
                            <div style={{ width: '100%', height: '300px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip cursor={{ fill: '#f8fafc' }} />
                                        <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
                                            {chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <button
                            onClick={handleLoad}
                            disabled={loading}
                            className="btn btn-outline w-full py-4 text-lg mb-12 flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <><Activity size={20} /> Load Nutrition Plan (Final Output) <ArrowRight size={20} /></>}
                        </button>
                    </div>
                )}

                {etlStep === 'load' && data && (
                    <div className="animate-fade-in">
                        <div className="card text-center mb-8 bg-green-50 border-green-100">
                            <h2 className="text-2xl font-bold text-green-800 mb-2">Stage 3: Data Loaded</h2>
                            <p className="text-green-700">Final Personalized Nutrition Recommendation Plan</p>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                                <div className="card overflow-hidden !p-0">
                                    <div className="bg-secondary p-6 text-white">
                                        <h3 className="text-2xl font-bold flex items-center gap-2 text-white">
                                            <CheckCircle2 className="text-accent" /> {data.diet.type}
                                        </h3>
                                        <p className="opacity-90 mt-1">{data.diet.description}</p>
                                    </div>
                                    <div className="p-8 grid md:grid-cols-2 gap-8">
                                        {Object.entries(data.diet.meals).map(([meal, mealData]) => (
                                            <div key={meal} className="flex gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
                                                <div className="w-10 h-10 rounded bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100">
                                                    <Clock size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-secondary">{meal} <span className="text-xs font-normal text-text-muted ml-1">{mealData.time}</span></h4>
                                                    <p className="text-sm text-text-muted mt-1">{mealData.items}</p>
                                                    <div className="mt-2 text-xs font-black text-primary uppercase">{mealData.quantity}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="card">
                                    <h3 className="font-bold mb-6 flex items-center gap-2 text-secondary">
                                        <PieChartIcon className="text-primary" /> Health Insights
                                    </h3>
                                    <div style={{ width: '100%', height: '220px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={bmiStats}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={50}
                                                    outerRadius={70}
                                                    paddingAngle={8}
                                                    dataKey="value"
                                                >
                                                    <Cell fill="#2563eb" />
                                                    <Cell fill="#10b981" />
                                                    <Cell fill="#f59e0b" />
                                                    <Cell fill="#ef4444" />
                                                </Pie>
                                                <Tooltip />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className="card bg-secondary text-white">
                                    <h3 className="font-bold mb-4 flex items-center gap-2 text-white">
                                        <AlertCircle className="text-accent" /> Expert Review
                                    </h3>
                                    <p className="text-sm opacity-90 leading-relaxed font-medium">
                                        {data.tips.general}. {data.tips.sleep}. This plan has been generated based on our internal nutrition heuristics.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setEtlStep('extract')}
                                    className="btn btn-outline w-full py-3"
                                >
                                    <RefreshCw size={18} className="mr-2" /> Re-run ETL Pipeline
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
