import React from 'react';
import { motion } from 'framer-motion';
import '../../../css/Admin/StatCards.css';

export default function StatCards({ stats = { total: 100, completed: 83, pending: 17, percentage: 83 } }) {
    const cardData = [
        { label: 'TOTAL PESERTA', value: stats.total, icon: '👥', color: '#257393' },
        { label: 'SELESAI', value: stats.completed, icon: '✅', color: '#10B981' },
        { label: 'BELUM', value: stats.pending, icon: '⏳', color: '#F59E0B' },
        { label: 'PERSENTASE', value: `${stats.percentage}%`, icon: '📈', color: '#8B5CF6' },
    ];

    return (
        <div className="admin-stat-cards-grid">
            {cardData.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    whileHover={{ y: -5, scale: 1.02, boxShadow: '0 12px 28px rgba(37, 115, 147, 0.15)' }}
                    className="admin-stat-card cursor-pointer flex justify-between items-center relative overflow-hidden"
                >
                    <div className="flex flex-col">
                        <span className="admin-stat-label">{item.label}</span>
                        <span className="admin-stat-value">{item.value}</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-xl shrink-0 border border-slate-100 shadow-2xs">
                        {item.icon}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
