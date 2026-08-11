import React from 'react';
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
        <div className="admin-table-card">
            {/* Table Card Header */}
            <div className="admin-table-header">
                <h3 className="admin-table-title">Daftar Peserta</h3>
                <button
                    type="button"
                    className="admin-view-all-btn"
                    onClick={onViewAll}
                >
                    Lihat Semua <span className="btn-arrow">❯</span>
                </button>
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
                        {participants.map((row) => {
                            const isCompleted = row.status === 'Selesai Tes';
                            return (
                                <tr key={row.id}>
                                    <td className="col-name">{row.name}</td>
                                    <td className="col-status">
                                        <span className={`status-badge ${isCompleted ? 'badge-completed' : 'badge-pending'}`}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="col-profile">
                                        {Array.isArray(row.profile) && row.profile.length > 0 ? (
                                            row.profile.map((p, idx) => (
                                                <React.Fragment key={idx}>
                                                    <span style={{ color: profileColorMap[p] || '#1E293B', fontWeight: 800 }}>
                                                        {p}
                                                    </span>
                                                    {idx < row.profile.length - 1 && <span className="profile-dot"> • </span>}
                                                </React.Fragment>
                                            ))
                                        ) : (
                                            <span style={{ color: '#94A3B8' }}>-</span>
                                        )}
                                    </td>
                                    <td className="col-date">{row.date}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
