import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DiscGrowthChart({ history = [] }) {
    const [selectedDimension, setSelectedDimension] = useState('ALL'); // 'ALL' | 'D' | 'I' | 'S' | 'C'

    // Sort history chronologically (oldest first for line chart progression)
    const chronologicalHistory = [...history].reverse();
    const count = chronologicalHistory.length;

    // Dimensions config
    const dimensions = [
        { key: 'D', name: 'Dominance', shortName: 'Dominance', color: '#EF4444', keyPercent: 'percent_d' },
        { key: 'I', name: 'Influence', shortName: 'Influence', color: '#F59E0B', keyPercent: 'percent_i' },
        { key: 'S', name: 'Steadiness', shortName: 'Steadiness', color: '#10B981', keyPercent: 'percent_s' },
        { key: 'C', name: 'Conscientiousness', shortName: 'Consc.', color: '#3B82F6', keyPercent: 'percent_c' },
    ];

    if (count === 0) {
        return null;
    }

    // Calculate growth delta between first and latest test if count >= 2
    const firstTest = chronologicalHistory[0];
    const latestTest = chronologicalHistory[count - 1];

    const getDelta = (key) => {
        if (count < 2) return 0;
        const firstVal = parseFloat(firstTest?.[`percent_${key.toLowerCase()}`] || 0);
        const latestVal = parseFloat(latestTest?.[`percent_${key.toLowerCase()}`] || 0);
        return Math.round(latestVal - firstVal);
    };

    // SVG Chart dimensions
    const width = 560;
    const height = 220;
    const paddingX = 38;
    const paddingY = 30;

    const chartW = width - paddingX * 2;
    const chartH = height - paddingY * 2;

    const getX = (idx) => {
        if (count === 1) return paddingX + chartW / 2;
        return paddingX + (idx / (count - 1)) * chartW;
    };

    const getY = (val) => {
        // Val ranges 0 to 100
        const percentage = Math.min(Math.max(val, 0), 100) / 100;
        return height - paddingY - percentage * chartH;
    };

    return (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs my-6">
            {/* Header Title & Filter Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#257393] flex items-center justify-center text-xl font-bold border border-teal-100 shadow-2xs">
                        📈
                    </div>
                    <div>
                        <h3 className="font-extrabold text-slate-900 text-base sm:text-lg leading-snug">
                            Grafik Perkembangan DISC
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                            {count >= 2
                                ? `Tren perubahan skor dari ${count} kali percobaan tes`
                                : 'Riwayat perkembangan skor kepribadianmu'}
                        </p>
                    </div>
                </div>

                {/* Dimension Selector Pills */}
                {count >= 2 && (
                    <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl self-start sm:self-auto overflow-x-auto max-w-full">
                        <button
                            type="button"
                            onClick={() => setSelectedDimension('ALL')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                                selectedDimension === 'ALL'
                                    ? 'bg-white text-slate-900 shadow-2xs'
                                    : 'text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            Semua
                        </button>
                        {dimensions.map((dim) => (
                            <button
                                key={dim.key}
                                type="button"
                                onClick={() => setSelectedDimension(dim.key)}
                                className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                                    selectedDimension === dim.key
                                        ? 'bg-white text-slate-900 shadow-2xs'
                                        : 'text-slate-500 hover:text-slate-800'
                                }`}
                                style={{
                                    color: selectedDimension === dim.key ? dim.color : undefined,
                                }}
                            >
                                {dim.key}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Single Test Motivational Banner vs Multi-Test Line Chart */}
            {count < 2 ? (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-teal-50/60 via-cyan-50/40 to-slate-50 border border-teal-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-white text-teal-600 flex items-center justify-center text-2xl shadow-sm border border-teal-100 shrink-0">
                            🌱
                        </div>
                        <div>
                            <h4 className="font-extrabold text-slate-900 text-sm">
                                Tes Pertama Berhasil Dicatat!
                            </h4>
                            <p className="text-xs text-slate-500 font-medium mt-0.5 max-w-md">
                                Lakukan tes ulang di masa mendatang (misal 1–3 bulan lagi) untuk melihat grafik tren perubahan dinamika kepribadianmu.
                            </p>
                        </div>
                    </div>
                    <div className="shrink-0 bg-white px-3 py-1.5 rounded-xl text-xs font-bold text-[#257393] border border-teal-200/80 shadow-2xs">
                        1 Tes Selesai
                    </div>
                </div>
            ) : (
                <div>
                    {/* Growth Stat Badges Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '20px' }}>
                        {dimensions.map((dim) => {
                            const delta = getDelta(dim.key);
                            const latestVal = Math.round(
                                parseFloat(latestTest?.[`percent_${dim.key.toLowerCase()}`] || 0)
                            );
                            return (
                                <motion.div
                                    key={dim.key}
                                    whileHover={{ y: -2 }}
                                    style={{
                                        padding: '10px 12px',
                                        borderRadius: '16px',
                                        background: '#f8fafc',
                                        border: '1px solid #f1f5f9',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        overflow: 'hidden',
                                        minWidth: 0,
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '6px' }}>
                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: dim.color, flexShrink: 0 }} />
                                        <span style={{ fontSize: '11px', fontWeight: 800, color: '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{dim.shortName}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                                        <span style={{ fontSize: '20px', fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>
                                            {latestVal}%
                                        </span>
                                        <span
                                            style={{
                                                fontSize: '10px',
                                                fontWeight: 800,
                                                padding: '2px 6px',
                                                borderRadius: '6px',
                                                whiteSpace: 'nowrap',
                                                ...(delta > 0
                                                    ? { background: '#d1fae5', color: '#047857' }
                                                    : delta < 0
                                                    ? { background: '#ffe4e6', color: '#be123c' }
                                                    : { background: '#e2e8f0', color: '#475569' })
                                            }}
                                        >
                                            {delta > 0 ? `+${delta}%` : delta < 0 ? `${delta}%` : '0%'}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* SVG Interactive Line Chart Container */}
                    <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                        <div style={{ minWidth: '340px' }}>
                            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
                                {/* Horizontal Grid Lines */}
                                {[0, 25, 50, 75, 100].map((val) => {
                                    const y = getY(val);
                                    return (
                                        <g key={val}>
                                            <line
                                                x1={paddingX}
                                                y1={y}
                                                x2={width - paddingX}
                                                y2={y}
                                                stroke="#E2E8F0"
                                                strokeDasharray="4 4"
                                            />
                                            <text
                                                x={paddingX - 8}
                                                y={y + 4}
                                                fill="#94A3B8"
                                                fontSize="10"
                                                fontWeight="600"
                                                textAnchor="end"
                                            >
                                                {val}%
                                            </text>
                                        </g>
                                    );
                                })}

                                {/* Lines & Dots for Dimensions */}
                                {dimensions
                                    .filter((d) => selectedDimension === 'ALL' || selectedDimension === d.key)
                                    .map((dim) => {
                                        const points = chronologicalHistory.map((item, idx) => {
                                            const val = parseFloat(item[dim.keyPercent] || 0);
                                            return {
                                                x: getX(idx),
                                                y: getY(val),
                                                val: Math.round(val),
                                                date: item.completed_at || `Tes ${idx + 1}`,
                                            };
                                        });

                                        const pathD = points.reduce((acc, pt, i) => {
                                            return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
                                        }, '');

                                        return (
                                            <g key={dim.key}>
                                                {/* Line Path */}
                                                <motion.path
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 1, ease: 'easeOut' }}
                                                    d={pathD}
                                                    fill="none"
                                                    stroke={dim.color}
                                                    strokeWidth={selectedDimension === dim.key ? '3.5' : '2.5'}
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    opacity={selectedDimension === 'ALL' || selectedDimension === dim.key ? 0.95 : 0.2}
                                                />

                                                {/* Points & Hover Labels */}
                                                {points.map((pt, i) => (
                                                    <g key={i} className="group cursor-pointer">
                                                        <circle
                                                            cx={pt.x}
                                                            cy={pt.y}
                                                            r={selectedDimension === dim.key ? '5' : '4'}
                                                            fill={dim.color}
                                                            stroke="#FFFFFF"
                                                            strokeWidth="2"
                                                            className="transition-transform group-hover:scale-125"
                                                        />
                                                    </g>
                                                ))}
                                            </g>
                                        );
                                    })}

                                {/* X-Axis Labels (Test dates / indices) */}
                                {chronologicalHistory.map((item, idx) => (
                                    <text
                                        key={idx}
                                        x={getX(idx)}
                                        y={height - 8}
                                        fill="#64748B"
                                        fontSize="10"
                                        fontWeight="700"
                                        textAnchor="middle"
                                    >
                                        {count > 6 ? `#${idx + 1}` : `Tes #${idx + 1}`}
                                    </text>
                                ))}
                            </svg>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
