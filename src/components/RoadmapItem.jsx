import React from 'react';
import { Clock, Star, ChevronRight, Youtube, PlayCircle } from 'lucide-react';

const RoadmapItem = ({ item, index }) => {
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-500';
            case 'medium': return 'bg-yellow-500';
            default: return 'bg-green-500';
        }
    };

    const getPhaseColor = (phase) => {
        switch (phase) {
            case 'Foundation': return 'from-blue-500 to-blue-600';
            case 'Intermediate': return 'from-purple-500 to-purple-600';
            default: return 'from-indigo-500 to-indigo-600';
        }
    };

    return (
        <div className={`border-l-4 border-indigo-500 bg-gradient-to-r ${getPhaseColor(item.phase)} bg-opacity-10 rounded-lg p-5 hover:shadow-lg transition-shadow`}>
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-indigo-600 shadow">
                        {index + 1}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-lg">{item.skill}</h3>
                        <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                            <span className="font-medium bg-white px-2 py-1 rounded">{item.phase} Phase</span>
                            <Clock size={14} />
                            <span>Week {item.startWeek}-{item.endWeek}</span>
                            <span>•</span>
                            <span className="font-semibold">{item.duration} weeks</span>
                        </div>
                    </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getPriorityColor(item.priority)} shadow`}>
                    {item.priority.toUpperCase()}
                </div>
            </div>

            <div className="bg-white rounded-lg p-3 mb-3">
                <div className="text-sm font-medium text-gray-700 mb-2">Progress Target:</div>
                <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                            style={{ width: `${item.currentLevel}%` }}
                        ></div>
                    </div>
                    <span className="text-sm font-bold text-gray-700 whitespace-nowrap">
                        {item.currentLevel}% → {item.targetLevel}%
                    </span>
                </div>
            </div>

            <div className="bg-white rounded-lg p-3 mb-3">
                <div className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Star size={16} className="text-yellow-500" />
                    Learning Milestones:
                </div>
                <div className="space-y-2">
                    {item.milestones.map((milestone, mIdx) => (
                        <div key={mIdx} className="flex items-start gap-2 text-sm text-gray-700">
                            <ChevronRight size={16} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                            <span>{milestone}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-700 mb-2">Recommended Resources:</div>
                <div className="flex flex-wrap gap-2">
                    {item.resources.map((resource, rIdx) => (
                        <span key={rIdx} className="bg-indigo-100 px-3 py-1 rounded-full text-xs font-medium text-indigo-700 border border-indigo-200">
                            {resource}
                        </span>
                    ))}
                </div>
            </div>

            {item.youtubeVideos && item.youtubeVideos.length > 0 && (
                <div className="bg-white rounded-lg p-3 mt-3">
                    <div className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <Youtube size={16} className="text-red-600" />
                        Recommended Video Tutorials:
                    </div>
                    <div className="space-y-2">
                        {item.youtubeVideos.map((video, vIdx) => (
                            <a
                                key={vIdx}
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 hover:underline group"
                            >
                                <PlayCircle size={14} className="group-hover:scale-110 transition-transform" />
                                {video.title}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default RoadmapItem;
