import React from 'react';

const StatsCard = ({ icon: Icon, value, label, gradient }) => (
    <div className={`bg-gradient-to-br ${gradient} rounded-xl shadow-lg p-6 text-white`}>
        <Icon size={32} className="mb-2" />
        <div className="text-3xl font-bold">{value}</div>
        <div className="text-sm opacity-90">{label}</div>
    </div>
);

export default StatsCard;
