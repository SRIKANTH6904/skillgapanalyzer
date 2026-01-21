import React from 'react';

const GapAnalysisCard = ({ gap }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'proficient': return 'text-green-600 bg-green-50 border-green-200';
            case 'near': return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'developing': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
            default: return 'text-red-600 bg-red-50 border-red-200';
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-500';
            case 'medium': return 'bg-yellow-500';
            default: return 'bg-green-500';
        }
    };

    return (
        <div className="border-2 border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(gap.priority)} animate-pulse`}></div>
                    <span className="font-bold text-gray-800">{gap.skill}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getStatusColor(gap.status)}`}>
                        {gap.status.toUpperCase()}
                    </span>
                </div>
                <div className="text-sm font-semibold text-gray-600">
                    {gap.current}% → {gap.required}%
                </div>
            </div>

            <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="absolute h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${gap.percentage}%` }}
                ></div>
                <div
                    className="absolute h-full border-r-4 border-green-500"
                    style={{ left: `${gap.required}%` }}
                ></div>
            </div>

            {gap.gap > 0 && (
                <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
                    <span>Gap: <span className="font-bold text-red-600">{gap.gap} points</span></span>
                    <span className="font-semibold capitalize bg-gray-100 px-2 py-1 rounded">
                        {gap.priority} priority
                    </span>
                </div>
            )}
        </div>
    );
};

export default GapAnalysisCard;
