import React from 'react';
import { Brain, CheckCircle } from 'lucide-react';

const EmptyState = () => (
    <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
            <Brain size={48} className="text-indigo-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Ready to Analyze Your Skills?
        </h3>
        <p className="text-gray-600 mb-4">
            Rate your current skill levels and click "Analyze My Skills" to get your personalized learning roadmap
        </p>
        <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span>Gap Detection</span>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span>Priority Analysis</span>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span>Custom Roadmap</span>
            </div>
        </div>
    </div>
);

export default EmptyState;
