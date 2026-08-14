import React from 'react';
import { motion } from 'framer-motion';
import '../../../css/Admin/CompletionChart.css';

export default function CompletionChart({ completed = 83, pending = 17 }) {
    const total = (completed + pending) || 100;
    const percentage = Math.round((completed / total) * 100);

    const radius = 50;
    const circumference = 2 * Math.PI * radius; // 314.159...
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(0, 196, 214, 0.12)' }}
            className="admin-chart-card transition-all"
        >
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
                            style={{ transition: 'stroke-dasharray 0.8s ease-in-out' }}
                        />
                    </svg>
                    <div className="admin-donut-center-text">
                        <span className="donut-number">{percentage}%</span>
                    </div>
                </div>

                {/* Legend Section */}
                <div className="admin-completion-legend">
                    <div className="completion-legend-item primary cursor-pointer hover:scale-105 transition-transform">
                        <span className="legend-count">{completed}</span>
                        <span className="legend-text">Selesai</span>
                    </div>
                    <div className="completion-legend-item secondary cursor-pointer hover:scale-105 transition-transform">
                        <span className="legend-count">{pending}</span>
                        <span className="legend-text">Belum Selesai</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
