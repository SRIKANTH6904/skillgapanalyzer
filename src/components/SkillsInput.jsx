import React from 'react';
import { BookOpen, Zap } from 'lucide-react';
import SkillSlider from './SkillSlider';

const SkillsInput = ({ skills, currentSkills, onSkillChange, onAnalyze, analyzing }) => (
    <div className="bg-white rounded-xl shadow-none p-4 h-full flex flex-col">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen size={24} className="text-indigo-600" />
            Rate Your Current Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto">
            {skills.map(skill => (
                <SkillSlider
                    key={skill}
                    skill={skill}
                    value={currentSkills[skill] || 0}
                    onChange={onSkillChange}
                />
            ))}
        </div>

        <button
            onClick={onAnalyze}
            disabled={analyzing}
            className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg"
        >
            {analyzing ? (
                <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Analyzing...
                </>
            ) : (
                <>
                    <Zap size={20} />
                    Analyze My Skills
                </>
            )}
        </button>
    </div>
);

export default SkillsInput;
