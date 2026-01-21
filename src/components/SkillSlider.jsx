import React from 'react';

const SkillSlider = ({ skill, value, onChange }) => (
    <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-gray-700">{skill}</label>
            <div className="flex items-center gap-2">
                <div className={`px-2 py-1 rounded text-xs font-bold ${value >= 80 ? 'bg-green-100 text-green-700' :
                        value >= 60 ? 'bg-blue-100 text-blue-700' :
                            value >= 40 ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                    }`}>
                    {value}%
                </div>
            </div>
        </div>
        <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(e) => onChange(skill, e.target.value)}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{
                background: `linear-gradient(to right, #4f46e5 0%, #4f46e5 ${value}%, #e5e7eb ${value}%, #e5e7eb 100%)`
            }}
        />
    </div>
);

export default SkillSlider;
