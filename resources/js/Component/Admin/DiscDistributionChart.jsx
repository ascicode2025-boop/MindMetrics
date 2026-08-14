import React from 'react';
import { motion } from 'framer-motion';
import '../../../css/Admin/DiscDistributionChart.css';

export default function DiscDistributionChart({ data = { d: 34, i: 28, s: 21, c: 17 } }) {
    // Total percentages sum to 100
    const total = (data.d + data.i + data.s + data.c) || 100;

    // Colors matching theme
    const colors = {
        d: '#D55353', // Red/Coral
        i: '#E5BD45', // Yellow/Gold
        s: '#4B90B8', // Cyan/Blue
        c: '#76B976', // Green
    };

    // Calculate strokeDasharray & strokeDashoffset for SVG donut ring (radius = 50, circum = 314.16)
    const radius = 50;
    const circumference = 2 * Math.PI * radius; // 314.159...

    const getArcProps = (percent, cumulativePercent) => {
        const strokeDasharray = `${(percent / 100) * circumference} ${circumference}`;
        const strokeDashoffset = -((cumulativePercent / 100) * circumference);
        return { strokeDasharray, strokeDashoffset };
    };

    let cumulative = 0;
    const segments = [
        { key: 'c', label: 'C', value: data.c, color: colors.c },
        { key: 's', label: 'S', value: data.s, color: colors.s },
        { key: 'd', label: 'D', value: data.d, color: colors.d },
        { key: 'i', label: 'I', value: data.i, color: colors.i },
    ].map((seg) => {
        const props = getArcProps(seg.value, cumulative);
        cumulative += seg.value;
        return { ...seg, ...props };
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(37, 115, 147, 0.12)' }}
            className="admin-chart-card transition-all"
        >
            <h3 className="admin-chart-title">DISTRIBUSI DISC</h3>
            <div className="admin-chart-body">
                <div className="admin-donut-wrapper">
                    <svg viewBox="0 0 140 140" className="admin-donut-svg">
                        {/* Dot pattern inside center */}
                        <defs>
                            <pattern id="dotPattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                                <circle cx="4" cy="4" r="1" fill="#E2E8F0" />
                            </pattern>
                        </defs>

                        {/* Center background pattern */}
                        <circle cx="70" cy="70" r="34" fill="url(#dotPattern)" />

                        {/* Donut Segments */}
                        {segments.map((seg) => (
                            <circle
                                key={seg.key}
                                cx="70"
                                cy="70"
                                r={radius}
                                fill="transparent"
                                stroke={seg.color}
                                strokeWidth="22"
                                strokeDasharray={seg.strokeDasharray}
                                strokeDashoffset={seg.strokeDashoffset}
                                transform="rotate(-90 70 70)"
                                style={{ transition: 'stroke-dasharray 0.8s ease-in-out' }}
                            />
                        ))}
                    </svg>
                </div>

                {/* Legend Section */}
                <div className="admin-disc-legend-grid">
                    <div className="admin-disc-legend-item cursor-pointer hover:scale-105 transition-transform" style={{ color: colors.d }}>
                        <span className="legend-letter">D</span>
                        <span className="legend-percent">{data.d}%</span>
                    </div>
                    <div className="admin-disc-legend-item cursor-pointer hover:scale-105 transition-transform" style={{ color: colors.i }}>
                        <span className="legend-letter">I</span>
                        <span className="legend-percent">{data.i}%</span>
                    </div>
                    <div className="admin-disc-legend-item cursor-pointer hover:scale-105 transition-transform" style={{ color: colors.s }}>
                        <span className="legend-letter">S</span>
                        <span className="legend-percent">{data.s}%</span>
                    </div>
                    <div className="admin-disc-legend-item cursor-pointer hover:scale-105 transition-transform" style={{ color: colors.c }}>
                        <span className="legend-letter">C</span>
                        <span className="legend-percent">{data.c}%</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
