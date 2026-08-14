import React from 'react';
import { motion } from 'framer-motion';
import '../../../css/Admin/RecentParticipantsTable.css';

const profileColorMap = {
    D: '#D55353', // Red
    I: '#E5BD45', // Yellow/Orange
    S: '#4B90B8', // Cyan/Blue
    C: '#76B976', // Green
};

export default function RecentParticipantsTable({
    participants = [
        { id: 1, name: 'Nadine Maulia', status: 'Selesai Tes', profile: ['I', 'S'], date: '09/08/2026' },
        { id: 2, name: 'Aryanto Pratama', status: 'Belum Tes', profile: ['D', 'C'], date: '09/08/2026' },
    ],
    onViewAll
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="admin-table-card shadow-sm hover:shadow-md transition-all"
        >
            {/* Table Card Header */}
            <div className="admin-table-header">
                <h3 className="admin-table-title">Daftar Peserta Baru</h3>
                <motion.button
                    type="button"
                    whileHover={{ scale: 1.05, x: 2 }}
                    whileTap={{ scale: 0.95 }}
                    className="admin-view-all-btn cursor-pointer"
                    onClick={onViewAll}
                >
                    Lihat Semua <span className="btn-arrow">❯</span>
                </motion.button>
            </div>

            <div className="admin-table-divider" />

            {/* Responsive Table Wrapper */}
            <div className="admin-table-responsive">
                <table className="admin-participants-table">
                    <thead>
                        <tr>
                            <th>Nama</th>
                            <th>Status</th>
                            <th>Profil</th>
                            <th>Tanggal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {participants.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center py-6 text-slate-400 text-xs font-semibold">
                                    Belum ada data peserta yang terdaftar.
                                </td>
                            </tr>
                        ) : (
                            participants.map((row, idx) => {
                                const isCompleted = row.status === 'Selesai Tes';
                                return (
                                    <motion.tr
                                        key={row.id || idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: 0.05 * idx }}
                                        whileHover={{ backgroundColor: '#F8FAFC' }}
                                        className="transition-colors"
                                    >
                                        <td className="col-name font-bold text-slate-800">{row.name}</td>
                                        <td className="col-status">
                                            <span className={`status-badge ${isCompleted ? 'badge-completed' : 'badge-pending'}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className="col-profile">
                                            {Array.isArray(row.profile) && row.profile.length > 0 ? (
                                                row.profile.map((p, idxP) => (
                                                    <React.Fragment key={idxP}>
                                                        <span style={{ color: profileColorMap[p] || '#1E293B', fontWeight: 800 }}>
                                                            {p}
                                                        </span>
                                                        {idxP < row.profile.length - 1 && <span className="profile-dot"> • </span>}
                                                    </React.Fragment>
                                                ))
                                            ) : (
                                                <span style={{ color: '#94A3B8' }}>-</span>
                                            )}
                                        </td>
                                        <td className="col-date">{row.date}</td>
                                    </motion.tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}
