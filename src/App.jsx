import React, { useState, useEffect } from 'react';
import { TrendingUp, Award, AlertCircle, CheckCircle } from 'lucide-react';
import { CAREER_PATHS } from './data/careerPaths';
import { SkillAlgorithms } from './utils/skillAlgorithms';

import Header from './components/Header';
import CareerSelector from './components/CareerSelector';
import SkillsInput from './components/SkillsInput';
import StatsCard from './components/StatsCard';
import GapAnalysisCard from './components/GapAnalysisCard';
import RoadmapItem from './components/RoadmapItem';
import EmptyState from './components/EmptyState';

function App() {
    const [selectedCareer, setSelectedCareer] = useState('Full Stack Developer');
    const [currentSkills, setCurrentSkills] = useState({});
    const [analyzing, setAnalyzing] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [gapAnalysis, setGapAnalysis] = useState(null);

    useEffect(() => {
        const requiredSkills = CAREER_PATHS[selectedCareer].required;
        const initialSkills = {};
        Object.keys(requiredSkills).forEach(skill => {
            initialSkills[skill] = currentSkills[skill] || 0;
        });
        setCurrentSkills(initialSkills);
        setShowResults(false);
    }, [selectedCareer]);

    const handleSkillChange = (skill, value) => {
        setCurrentSkills(prev => ({ ...prev, [skill]: parseInt(value) || 0 }));
    };

    const handleAnalyze = () => {
        setAnalyzing(true);
        setTimeout(() => {
            const requiredSkills = CAREER_PATHS[selectedCareer].required;
            const analysis = SkillAlgorithms.detectGaps(currentSkills, requiredSkills);
            const roadmap = SkillAlgorithms.generateRoadmap(analysis.gaps);
            setGapAnalysis({ ...analysis, roadmap });
            setAnalyzing(false);
            setShowResults(true);
        }, 1500);
    };

    const requiredSkills = Object.keys(CAREER_PATHS[selectedCareer].required);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
            <div className="max-w-7xl mx-auto">
                <Header />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Sidebar */}
                    <div className="space-y-6">
                        <CareerSelector
                            selectedCareer={selectedCareer}
                            onCareerChange={setSelectedCareer}
                        />
                        <SkillsInput
                            skills={requiredSkills}
                            currentSkills={currentSkills}
                            onSkillChange={handleSkillChange}
                            onAnalyze={handleAnalyze}
                            analyzing={analyzing}
                        />
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {!showResults ? (
                            <EmptyState />
                        ) : (
                            <>
                                <div className="grid grid-cols-3 gap-4">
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

                                <div className="bg-white rounded-xl shadow-lg p-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                        <AlertCircle size={28} className="text-indigo-600" />
                                        Skill Gap Analysis
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {gapAnalysis.gaps.map((gap, idx) => (
                                            <GapAnalysisCard key={idx} gap={gap} />
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl shadow-lg p-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                        <TrendingUp size={28} className="text-indigo-600" />
                                        Your Personalized Learning Roadmap
                                    </h2>
                                    <div className="space-y-4">
                                        {gapAnalysis.roadmap.map((item, idx) => (
                                            <RoadmapItem key={idx} item={item} index={idx} />
                                        ))}
                                    </div>

                                    <div className="mt-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl">
                                        <div className="flex items-start gap-3">
                                            <Award className="text-green-600 flex-shrink-0" size={28} />
                                            <div>
                                                <div className="font-bold text-green-800 text-lg">🎯 Estimated Timeline</div>
                                                <div className="text-sm text-green-700 mt-2">
                                                    Complete this personalized roadmap in approximately{' '}
                                                    <span className="font-bold text-lg text-green-900">
                                                        {gapAnalysis.roadmap.reduce((acc, item) => acc + item.duration, 0)} weeks
                                                    </span>
                                                    {' '}of focused learning to achieve <span className="font-bold">{selectedCareer}</span> level competency.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
