import React, { useState } from 'react';
import AdminLayout from '../../Component/Admin/AdminLayout';
import '../../../css/Admin/DaftarPeserta.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.6" />
        </svg>
    );
}

const profileColorMap = {
    D: '#D55353',
    I: '#E5BD45',
    S: '#4B90B8',
    C: '#76B976',
};

export default function DaftarPeserta({ onNavigate }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterProfile, setFilterProfile] = useState('semua');
    const [filterStatus, setFilterStatus] = useState('semua');
    const [selectedParticipant, setSelectedParticipant] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    // Data peserta dummy (sesuai contoh desain & data riil)
    const initialParticipants = [
        { id: 1, name: 'Nadine Maulia', email: 'nadine@email.com', status: 'Selesai Tes', profile: ['I', 'S'], date: '09/08/2026' },
        { id: 2, name: 'Aryanto Pratama', email: 'arya@email.com', status: 'Belum Tes', profile: [], date: '-------' },
        { id: 3, name: 'Nadine Maulia', email: 'nadine@email.com', status: 'Selesai Tes', profile: ['I', 'S'], date: '09/08/2026' },
        { id: 4, name: 'Aryanto Pratama', email: 'arya@email.com', status: 'Belum Tes', profile: [], date: '-------' },
        { id: 5, name: 'Nadine Maulia', email: 'nadine@email.com', status: 'Selesai Tes', profile: ['I', 'S'], date: '09/08/2026' },
        { id: 6, name: 'Aryanto Pratama', email: 'arya@email.com', status: 'Belum Tes', profile: [], date: '-------' },
    ];

    // Filter Logic
    const filteredParticipants = initialParticipants.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              p.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesProfile = filterProfile === 'semua' || p.profile.includes(filterProfile.toUpperCase());
        const matchesStatus = filterStatus === 'semua' || p.status === filterStatus;
        return matchesSearch && matchesProfile && matchesStatus;
    });

    return (
        <AdminLayout currentPath="/admin/peserta" activeTab="peserta" onNavigate={onNavigate}>
            <div className="admin-peserta-wrapper">
                {/* Decorative Floating Stars */}
                <div className="admin-bg-star star-pos-1 star-anim-1">
                    <StarShape color="#FACC15" />
                </div>
                <div className="admin-bg-star star-pos-2 star-anim-2">
                    <StarShape color="#4ADE80" />
                </div>
                <div className="admin-bg-star star-pos-3 star-anim-3">
                    <StarShape color="#38BDF8" />
                </div>
                <div className="admin-bg-star star-pos-4 star-anim-1">
                    <StarShape color="#F87171" />
                </div>
                <div className="admin-bg-star star-pos-5 star-anim-2">
                    <StarShape color="#A855F7" />
                </div>

                {/* 1. Header Section */}
                <div className="admin-peserta-header">
                    <div className="admin-peserta-title-container">
                        <div className="admin-title-dash" />
                        <h1 className="admin-peserta-title">Peserta</h1>
                    </div>
                    <p className="admin-peserta-subtitle">
                        Kelola dan pantau seluruh peserta asesmen disini.
                    </p>
                </div>

                {/* 2. Controls Section (Search & Filters) */}
                <div className="admin-peserta-controls-bar">
                    <div className="admin-filter-label-top">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                        </svg>
                        <span>Filter</span>
                    </div>

                    <div className="admin-controls-inputs-row">
                        {/* Search Input Box */}
                        <div className="admin-search-box">
                            <input
                                type="text"
                                className="admin-search-input"
                                placeholder="Cari nama atau email.."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <svg className="admin-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </div>

                        {/* Dropdown Filters */}
                        <div className="admin-filters-group">
                            {/* Filter Profil */}
                            <div className="admin-filter-select-wrapper">
                                <span className="select-icon-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                        <line x1="16" y1="13" x2="8" y2="13" />
                                        <line x1="16" y1="17" x2="8" y2="17" />
                                    </svg>
                                </span>
                                <select
                                    className="admin-filter-select"
                                    value={filterProfile}
                                    onChange={(e) => setFilterProfile(e.target.value)}
                                >
                                    <option value="semua">Semua Profil</option>
                                    <option value="d">Dominance (D)</option>
                                    <option value="i">Influence (I)</option>
                                    <option value="s">Steadiness (S)</option>
                                    <option value="c">Conscientiousness (C)</option>
                                </select>
                                <span className="select-arrow-right">▼</span>
                            </div>

                            {/* Filter Status */}
                            <div className="admin-filter-select-wrapper">
                                <span className="select-icon-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                        <line x1="9" y1="15" x2="11" y2="17" />
                                        <line x1="11" y1="17" x2="15" y2="13" />
                                    </svg>
                                </span>
                                <select
                                    className="admin-filter-select"
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                >
                                    <option value="semua">Semua Status</option>
                                    <option value="Selesai Tes">Selesai Tes</option>
                                    <option value="Belum Tes">Belum Tes</option>
                                </select>
                                <span className="select-arrow-right">▼</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Table Card */}
                <div className="admin-peserta-table-card">
                    <div className="admin-peserta-table-responsive">
                        <table className="admin-peserta-table">
                            <thead>
                                <tr>
                                    <th>Nama</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Profil</th>
                                    <th>Tanggal Tes</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredParticipants.length > 0 ? (
                                    filteredParticipants.map((row) => {
                                        const isCompleted = row.status === 'Selesai Tes';
                                        return (
                                            <tr key={row.id}>
                                                <td className="col-name">{row.name}</td>
                                                <td className="col-email">{row.email}</td>
                                                <td className="col-status">
                                                    <span className={`status-pill ${isCompleted ? 'status-pill-completed' : 'status-pill-pending'}`}>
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
                                                        <span style={{ color: '#94A3B8' }}>-------</span>
                                                    )}
                                                </td>
                                                <td className="col-date-tes">{row.date}</td>
                                                <td className="col-aksi">
                                                    <button
                                                        type="button"
                                                        className="btn-action-lihat"
                                                        onClick={() => {
                                                            if (row.status === 'Selesai Tes') {
                                                                if (onNavigate) {
                                                                    onNavigate('/admin/hasil-pdf', { participant: row });
                                                                }
                                                            } else {
                                                                setSelectedParticipant(row);
                                                            }
                                                        }}
                                                    >
                                                        Lihat
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: 'center', padding: '32px', color: '#64748B' }}>
                                            Tidak ada data peserta yang cocok dengan pencarian/filter.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* 4. Pagination Bar */}
                    <div className="admin-pagination-container">
                        <button
                            type="button"
                            className="pagination-arrow-btn"
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            aria-label="Previous Page"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                        </button>

                        <div className="pagination-pills-bar">
                            {[1, 2, 3].map(page => (
                                <button
                                    key={page}
                                    type="button"
                                    className={`page-num-btn ${currentPage === page ? 'active' : ''}`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            ))}
                            <span className="page-dots">...</span>
                            {[12, 13, 14, 15].map(page => (
                                <button
                                    key={page}
                                    type="button"
                                    className={`page-num-btn ${currentPage === page ? 'active' : ''}`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="pagination-arrow-btn"
                            onClick={() => setCurrentPage(prev => Math.min(15, prev + 1))}
                            aria-label="Next Page"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal Detail Peserta Belum Tes (Matching Design Screenshot) */}
            {selectedParticipant && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(15, 23, 42, 0.45)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '16px'
                    }}
                    onClick={() => setSelectedParticipant(null)}
                >
                    <div
                        style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '28px',
                            padding: '36px 28px',
                            maxWidth: '340px',
                            width: '100%',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.2)',
                            textAlign: 'center'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Top Icon Circle (X in Dark Cyan Circle) */}
                        <div
                            style={{
                                width: '68px',
                                height: '68px',
                                borderRadius: '50%',
                                border: '4px solid #2B7A9E',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 18px'
                            }}
                        >
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2B7A9E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </div>

                        {/* Participant Name */}
                        <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#132D46', margin: '0 0 16px 0', letterSpacing: '-0.3px' }}>
                            {selectedParticipant.name}
                        </h3>

                        {/* Status Label & Badge Pill */}
                        <div style={{ marginBottom: '16px' }}>
                            <p style={{ fontSize: '14px', fontWeight: '700', color: '#132D46', margin: '0 0 8px 0' }}>
                                Status Asesmen
                            </p>
                            <span
                                style={{
                                    backgroundColor: '#DB6C6C',
                                    color: '#ffffff',
                                    padding: '5px 22px',
                                    borderRadius: '50px',
                                    fontSize: '13px',
                                    fontWeight: '700',
                                    display: 'inline-block'
                                }}
                            >
                                Belum Tes
                            </span>
                        </div>

                        {/* Description Text */}
                        <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 28px 0', lineHeight: '1.4' }}>
                            Peserta belum menyelesaikan asesmen DISC.
                        </p>

                        {/* Action Button Oke */}
                        <button
                            type="button"
                            style={{
                                backgroundColor: '#2B7A9E',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '50px',
                                padding: '10px 44px',
                                fontSize: '15px',
                                fontWeight: '700',
                                cursor: 'pointer',
                                boxShadow: '0 4px 14px rgba(43, 122, 158, 0.3)'
                            }}
                            onClick={() => setSelectedParticipant(null)}
                        >
                            Oke
                        </button>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
