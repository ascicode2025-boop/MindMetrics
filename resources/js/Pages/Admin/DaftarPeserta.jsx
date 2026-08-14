import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

import { adminApi } from '../../services/api';

export default function DaftarPeserta({ onNavigate }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterProfile, setFilterProfile] = useState('semua');
    const [filterStatus, setFilterStatus] = useState('semua');
    const [selectedParticipant, setSelectedParticipant] = useState(null);
    const [historyModalParticipant, setHistoryModalParticipant] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    
    const [participants, setParticipants] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchParticipants = async () => {
        try {
            const res = await adminApi.getParticipants({
                search: searchTerm,
                profile: filterProfile,
                status: filterStatus
            });
            setParticipants(res.data?.participants || []);
        } catch (err) {
            console.error('Failed to fetch participants:', err);
        } finally {
            setLoading(false);
        }
    };

    // Debounce search and refetch when filters change
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            fetchParticipants();
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm, filterProfile, filterStatus]);

    // Data peserta dummy (sesuai contoh desain & data riil)
    // We are now using real state: `participants`
    
    // The filtering is actually done in backend now based on the query params above, 
    // but just to be safe if anything leaks we can map participants directly.
    const filteredParticipants = participants;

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
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: 'center', padding: '32px', color: '#64748B' }}>
                                            Memuat data peserta...
                                        </td>
                                    </tr>
                                ) : filteredParticipants.length > 0 ? (
                                    filteredParticipants.map((row) => {
                                        const isCompleted = row.status === 'Selesai Tes';
                                        return (
                                            <tr key={row.id}>
                                                <td className="col-name">{row.name}</td>
                                                <td className="col-email">{row.email}</td>
                                                <td className="col-status">
                                                    <div className="flex items-center gap-1.5 flex-wrap">
                                                        <span className={`status-pill ${isCompleted ? 'status-pill-completed' : 'status-pill-pending'}`}>
                                                            {row.status}
                                                        </span>
                                                        {isCompleted && row.test_count > 1 && (
                                                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#E8F8FA] text-[#1e5868] border border-[#BDE8F1]" title={`Peserta ini telah mengikuti tes sebanyak ${row.test_count} kali`}>
                                                                {row.test_count}x Tes
                                                            </span>
                                                        )}
                                                    </div>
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
                                                            if (isCompleted) {
                                                                if (row.all_results && row.all_results.length > 1) {
                                                                    setHistoryModalParticipant(row);
                                                                } else if (onNavigate) {
                                                                    onNavigate('/admin/hasil-pdf?userId=' + row.id + '&resultId=' + (row.result_id || '') + '&name=' + encodeURIComponent(row.name), { participant: row });
                                                                }
                                                            } else {
                                                                setSelectedParticipant(row);
                                                            }
                                                        }}
                                                    >
                                                        {isCompleted && row.test_count > 1 ? 'Lihat Riwayat' : 'Lihat'}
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

            {/* Modal Detail Peserta Belum Tes */}
            <AnimatePresence>
                {selectedParticipant && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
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
                        <motion.div
                            initial={{ scale: 0.85, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 20, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 340, damping: 25 }}
                            style={{
                                backgroundColor: '#ffffff',
                                borderRadius: '28px',
                                padding: '36px 28px',
                                maxWidth: '340px',
                                width: '100%',
                                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.2)',
                                textAlign: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Background Soft Glow */}
                            <div className="absolute -top-16 -right-16 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

                            {/* Top Close Button */}
                            <button
                                type="button"
                                onClick={() => setSelectedParticipant(null)}
                                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                title="Tutup"
                            >
                                ✕
                            </button>

                            {/* MetricBot Mascot (Replacing the X Icon) */}
                            <motion.div 
                                initial={{ y: 15, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                                className="w-24 h-24 mb-4 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-md bg-slate-50"
                            >
                                <img 
                                    src="/Assets/mascot_metricbot.jpg" 
                                    alt="MetricBot" 
                                    className="w-full h-full object-cover object-top"
                                />
                            </motion.div>

                            {/* Participant Name */}
                            <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#132D46', margin: '0 0 16px 0', letterSpacing: '-0.3px' }}>
                                {selectedParticipant.name}
                            </h3>

                            {/* Status Label & Badge Pill */}
                            <div style={{ marginBottom: '16px' }}>
                                <p style={{ fontSize: '14px', fontWeight: '700', color: '#132D46', margin: '0 0 8px 0' }}>
                                    Status Asesmen
                                </p>
                                <motion.span
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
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
                                </motion.span>
                            </div>

                            {/* Description Text */}
                            <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 28px 0', lineHeight: '1.4' }}>
                                Peserta belum menyelesaikan asesmen DISC.
                            </p>

                            {/* Action Button Oke */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                style={{
                                    background: 'linear-gradient(135deg, #4caac4 0%, #257393 100%)',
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
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}

                {/* Modal Select Riwayat Tes (Jika peserta melakukan tes > 1x) */}
                {historyModalParticipant && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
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
                        onClick={() => setHistoryModalParticipant(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.85, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 20, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 340, damping: 25 }}
                            style={{
                                backgroundColor: '#ffffff',
                                borderRadius: '28px',
                                padding: '28px 24px',
                                maxWidth: '440px',
                                width: '100%',
                                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.2)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => setHistoryModalParticipant(null)}
                                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                title="Tutup"
                            >
                                ✕
                            </button>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5BBAD1] to-[#398FA7] text-white flex items-center justify-center font-black text-lg shadow-sm">
                                    📋
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#132D46', margin: 0 }}>
                                        {historyModalParticipant.name}
                                    </h3>
                                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                                        Riwayat Pengerjaan Tes ({historyModalParticipant.test_count}x Asesmen)
                                    </p>
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 mb-3.5 leading-relaxed font-medium">
                                Pilih riwayat pengerjaan tes yang ingin Anda lihat atau cetak ke PDF:
                            </p>

                            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                                {historyModalParticipant.all_results?.map((resItem, idx) => {
                                    const isLatest = idx === historyModalParticipant.all_results.length - 1;
                                    return (
                                        <div
                                            key={resItem.id}
                                            className="p-3 rounded-xl border border-slate-200 hover:border-[#398FA7] bg-slate-50/70 hover:bg-cyan-50/40 transition-all flex items-center justify-between gap-3"
                                        >
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-extrabold text-xs text-[#0d283e]">
                                                        {resItem.test_number}
                                                    </span>
                                                    {isLatest && (
                                                        <span className="px-2 py-0.2 rounded-full text-[9px] font-black bg-emerald-100 text-emerald-700">
                                                            Terbaru
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
                                                    <span>📅 {resItem.date}</span>
                                                    <span>•</span>
                                                    <span className="font-bold text-[#398FA7]">
                                                        {resItem.profile?.join(' • ')}
                                                    </span>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setHistoryModalParticipant(null);
                                                    if (onNavigate) {
                                                        onNavigate('/admin/hasil-pdf?userId=' + historyModalParticipant.id + '&resultId=' + resItem.id + '&name=' + encodeURIComponent(historyModalParticipant.name), {
                                                            participant: {
                                                                ...historyModalParticipant,
                                                                result_id: resItem.id,
                                                                profile: resItem.profile,
                                                                profile_name: resItem.profile_name,
                                                                date: resItem.date,
                                                                percent_d: resItem.percent_d,
                                                                percent_i: resItem.percent_i,
                                                                percent_s: resItem.percent_s,
                                                                percent_c: resItem.percent_c,
                                                            }
                                                        });
                                                    }
                                                }}
                                                className="px-3.5 py-1.5 bg-[#398FA7] hover:bg-[#257393] text-white text-xs font-bold rounded-full shadow-xs transition-colors shrink-0 cursor-pointer"
                                            >
                                                Lihat PDF
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
}
