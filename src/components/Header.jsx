import React from 'react';
import { Brain } from 'lucide-react';

const Header = () => (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl">
                <Brain className="text-white" size={32} />
            </div>
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Skill Gap Analyzer</h1>
                <p className="text-gray-600">Discover what to learn next with AI-powered insights</p>
            </div>
        </div>
    </div>
);

export default Header;
