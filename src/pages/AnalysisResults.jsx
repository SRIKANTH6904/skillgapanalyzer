import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TrendingUp, Award, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import GapAnalysisCard from '../components/GapAnalysisCard';
import RoadmapItem from '../components/RoadmapItem';

const AnalysisResults = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Redirect to home if no state is present
    React.useEffect(() => {
        if (!location.state) {
            navigate('/');
        }
    }, [location, navigate]);

    if (!location.state) return null;

    const { gapAnalysis, selectedCareer } = location.state;

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium mb-2 hover:-translate-x-1 transition-transform"
                    >
                        <ArrowLeft size={20} /> Back to Assessment
                    </button>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Analysis Results: <span className="text-indigo-600">{selectedCareer}</span>
                    </h1>
                </div>
                <div className="hidden md:block text-sm text-gray-500">
                    Analysis generated on {new Date().toLocaleDateString()}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    icon={Award}
                    value={`${gapAnalysis.readinessScore}%`}
                    label="Career Readiness"
                    gradient="from-green-500 to-emerald-600"
                />
                <StatsCard
                    icon={CheckCircle}
                    value={`${gapAnalysis.skillsReady}/${gapAnalysis.totalSkills}`}
                    label="Skills Proficient"
                    gradient="from-blue-500 to-cyan-600"
                />
                <StatsCard
                    icon={TrendingUp}
                    value={gapAnalysis.roadmap.length}
                    label="Skills to Learn"
                    gradient="from-purple-500 to-pink-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b pb-4">
                        <AlertCircle size={28} className="text-indigo-600" />
                        Skill Gap Breakdown
                    </h2>
                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                        {gapAnalysis.gaps.map((gap, idx) => (
                            <GapAnalysisCard key={idx} gap={gap} />
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b pb-4">
                        <TrendingUp size={28} className="text-indigo-600" />
                        Personalized Roadmap
                    </h2>

                    <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                        <div className="flex items-start gap-3">
                            <Award className="text-green-600 flex-shrink-0 mt-1" size={24} />
                            <div>
                                <div className="font-bold text-green-800">Estimated Timeline</div>
                                <div className="text-sm text-green-700 mt-1">
                                    <span className="font-bold text-lg text-green-900">
                                        {gapAnalysis.roadmap.reduce((acc, item) => acc + item.duration, 0)} weeks
                                    </span>
                                    {' '}to reach {selectedCareer} level.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                        {gapAnalysis.roadmap.map((item, idx) => (
                            <RoadmapItem key={idx} item={item} index={idx} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalysisResults;
