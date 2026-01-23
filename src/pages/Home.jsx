import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import CareerSelector from '../components/CareerSelector';
import SkillsInput from '../components/SkillsInput';
import { CAREER_PATHS } from '../data/careerPaths';
import { SkillAlgorithms } from '../utils/skillAlgorithms';

const Home = () => {
    const navigate = useNavigate();
    const [selectedCareer, setSelectedCareer] = useState('Full Stack Developer');
    const [currentSkills, setCurrentSkills] = useState({});
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        const requiredSkills = CAREER_PATHS[selectedCareer].required;
        const initialSkills = {};
        Object.keys(requiredSkills).forEach(skill => {
            initialSkills[skill] = currentSkills[skill] || 0;
        });
        setCurrentSkills(initialSkills);
    }, [selectedCareer]);

    const handleSkillChange = (skill, value) => {
        setCurrentSkills(prev => ({ ...prev, [skill]: parseInt(value) || 0 }));
    };

    const handleAnalyze = () => {
        setAnalyzing(true);
        // Simulate analysis calculation time
        setTimeout(() => {
            const requiredSkills = CAREER_PATHS[selectedCareer].required;
            const analysis = SkillAlgorithms.detectGaps(currentSkills, requiredSkills);
            const roadmap = SkillAlgorithms.generateRoadmap(analysis.gaps);

            setAnalyzing(false);
            navigate('/results', {
                state: {
                    gapAnalysis: { ...analysis, roadmap },
                    selectedCareer
                }
            });
        }, 1500);
    };

    const requiredSkillsList = Object.keys(CAREER_PATHS[selectedCareer].required);

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center h-full pt-8">
            <div className="lg:w-1/3 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-indigo-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                            <Sparkles size={24} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Start Your Journey</h2>
                    </div>
                    <p className="text-gray-600 mb-6">
                        Select your dream career and tell us where you currently stand. We'll build a custom roadmap just for you.
                    </p>
                    <CareerSelector
                        selectedCareer={selectedCareer}
                        onCareerChange={setSelectedCareer}
                    />
                </div>

                <div className="hidden lg:block bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
                    <h3 className="font-bold text-lg mb-2">Why use Skill Gap Analyzer?</h3>
                    <ul className="space-y-2 text-indigo-100 text-sm">
                        <li className="flex items-center gap-2"><ArrowRight size={14} /> AI-driven skill assessment</li>
                        <li className="flex items-center gap-2"><ArrowRight size={14} /> Personalized learning path</li>
                        <li className="flex items-center gap-2"><ArrowRight size={14} /> Curated video resources</li>
                    </ul>
                </div>
            </div>

            <div className="lg:w-2/3 w-full bg-white rounded-2xl shadow-xl border border-indigo-100 p-1">
                <SkillsInput
                    skills={requiredSkillsList}
                    currentSkills={currentSkills}
                    onSkillChange={handleSkillChange}
                    onAnalyze={handleAnalyze}
                    analyzing={analyzing}
                />
            </div>
        </div>
    );
};

export default Home;
