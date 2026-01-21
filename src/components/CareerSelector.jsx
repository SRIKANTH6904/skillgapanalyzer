import React from 'react';
import { Target, CheckCircle } from 'lucide-react';
import { CAREER_PATHS } from '../data/careerPaths';

const CareerSelector = ({ selectedCareer, onCareerChange }) => (
    <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Target size={24} className="text-indigo-600" />
            Target Career Path
        </h2>

        <div className="space-y-3">
            {Object.entries(CAREER_PATHS).map(([career, data]) => (
                <div
                    key={career}
                    onClick={() => onCareerChange(career)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedCareer === career
                            ? 'border-indigo-500 bg-indigo-50 shadow-md'
                            : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                        }`}
                >
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">{data.icon}</span>
                        <div className="flex-1">
                            <div className="font-semibold text-gray-800">{career}</div>
                            <div className="text-sm text-gray-600">
                                {Object.keys(data.required).length} skills required
                            </div>
                        </div>
                        {selectedCareer === career && (
                            <CheckCircle className="text-indigo-600" size={24} />
                        )}
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default CareerSelector;
