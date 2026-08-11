import React from 'react';
import '../../../css/Admin/StatCards.css';

export default function StatCards({ stats = { total: 100, completed: 83, pending: 17, percentage: 83 } }) {
    const cardData = [
        { label: 'TOTAL PESERTA', value: stats.total },
        { label: 'SELESAI', value: stats.completed },
        { label: 'BELUM', value: stats.pending },
        { label: 'PERSENTASE', value: `${stats.percentage}%` },
    ];

    return (
        <div className="admin-stat-cards-grid">
            {cardData.map((item, index) => (
                <div key={index} className="admin-stat-card">
                    <span className="admin-stat-label">{item.label}</span>
                    <span className="admin-stat-value">{item.value}</span>
                </div>
            ))}
        </div>
    );
}
