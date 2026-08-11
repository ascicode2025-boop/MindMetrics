import React from 'react';
import '../../../css/Admin/CompletionChart.css';

export default function CompletionChart({ completed = 83, pending = 17 }) {
    const total = (completed + pending) || 100;
    const percentage = Math.round((completed / total) * 100);

    const radius = 50;
    const circumference = 2 * Math.PI * radius; // 314.159...
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;

    return (
        <div className="admin-chart-card">
            <h3 className="admin-chart-title right-align-title">SELESAI</h3>
            <div className="admin-chart-body">
                <div className="admin-donut-wrapper">
                    <svg viewBox="0 0 140 140" className="admin-donut-svg">
                        {/* Background track circle */}
                        <circle
                            cx="70"
                            cy="70"
                            r={radius}
                            fill="transparent"
                            stroke="#E6F7FA"
                            strokeWidth="20"
                        />
                        {/* Active Cyan Arc */}
                        <circle
                            cx="70"
                            cy="70"
                            r={radius}
                            fill="transparent"
                            stroke="#00C4D6"
                            strokeWidth="20"
                            strokeDasharray={strokeDasharray}
                            strokeDashoffset="0"
                            strokeLinecap="round"
                            transform="rotate(-90 70 70)"
                            style={{ transition: 'stroke-dasharray 0.5s ease' }}
                        />
                    </svg>
                    <div className="admin-donut-center-text">
                        <span className="donut-number">{percentage}%</span>
                    </div>
                </div>

                {/* Legend Section */}
                <div className="admin-completion-legend">
                    <div className="completion-legend-item primary">
                        <span className="legend-count">{completed}</span>
                        <span className="legend-text">Selesai</span>
                    </div>
                    <div className="completion-legend-item secondary">
                        <span className="legend-count">{pending}</span>
                        <span className="legend-text">Belum Selesai</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
