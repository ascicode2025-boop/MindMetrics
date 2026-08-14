import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import { discApi } from '../../services/api';
import '../../../css/Footer.css';
import '../../../css/Peserta/DaftarHasil.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
            <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={color} opacity="0.7"
            />
        </svg>
    );
}

function ArrowRight() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="#257393" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
        </svg>
    );
}

const STARS = [
    { top: '90px',  left: '52%',  size: '28px', color: '#FACC15', anim: 'daftar-star-anim-1' },
    { top: '75px',  left: '62%',  size: '22px', color: '#4ADE80', anim: 'daftar-star-anim-2' },
    { top: '105px', left: '73%',  size: '30px', color: '#38BDF8', anim: 'daftar-star-anim-3' },
    { top: '80px',  left: '83%',  size: '24px', color: '#F87171', anim: 'daftar-star-anim-1' },
    { top: '110px', left: '91%',  size: '26px', color: '#c084fc', anim: 'daftar-star-anim-2' },
];

const profileColors = { D: '#d94335', I: '#f5cb42', S: '#5cae76', C: '#468fb7' };

export default function DaftarHasil({ onNavigate }) {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState(null);

    useEffect(() => {
        discApi.getHistory()
            .then(res => {
                setHistory(res.data?.history ?? []);
            })
            .catch(() => setError('Gagal memuat riwayat tes. Coba refresh halaman.'))
            .finally(() => setLoading(false));
    }, []);

    const handleCardClick = (result) => {
        // Cache the selected result for HasilTest to display
        localStorage.setItem('disc_result', JSON.stringify(result));
        if (onNavigate) onNavigate('/peserta/hasil-tes');
    };

    return (
        <div className="daftar-page">

            {/* ── Floating Stars ── */}
            {STARS.map((s, i) => (
                <div key={i} className={`daftar-star ${s.anim}`}
                    style={{ top: s.top, left: s.left, width: s.size, height: s.size }}>
                    <StarShape color={s.color} />
                </div>
            ))}

            {/* ── Navbar ── */}
            <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />

            {/* ── Main Content ── */}
            <main className="daftar-main">

                <div className="daftar-heading-wrap">
                    <h1 className="daftar-heading">Lihat Daftar Hasil Tesmu Disini</h1>
                    <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
                        Kamu bisa tes ulang kapan saja. Klik hasil tes untuk melihat detail.
                    </p>
                </div>

                {loading ? (
                    <div className="daftar-empty">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                            style={{ width: 36, height: 36, border: '3px solid #e2e8f0', borderTopColor: '#257393', borderRadius: '50%', margin: '0 auto 12px' }}
                        />
                        <span style={{ color: '#64748b', fontSize: '0.875rem' }}>Memuat riwayat tes...</span>
                    </div>
                ) : error ? (
                    <div className="daftar-empty" style={{ color: '#e55' }}>{error}</div>
                ) : history.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="daftar-empty"
                    >
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📋</div>
                        <p style={{ fontWeight: 600, color: '#0c233e', marginBottom: '6px' }}>Belum ada riwayat tes</p>
                        <p style={{ color: '#64748b', fontSize: '0.82rem' }}>Kerjakan tes DISC untuk memulai asesmen kepribadianmu.</p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onNavigate && onNavigate('/peserta/tes')}
                            style={{
                                marginTop: '16px',
                                background: 'linear-gradient(to right, #4caac4, #257393)',
                                color: 'white', border: 'none', borderRadius: '999px',
                                padding: '9px 24px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                            }}
                        >
                            Mulai Tes Sekarang
                        </motion.button>
                    </motion.div>
                ) : (
                    <div className="daftar-list">
                        <AnimatePresence>
                            {history.map((result, idx) => (
                                <motion.div
                                    key={result.id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.06 }}
                                    className="daftar-card"
                                    onClick={() => handleCardClick(result)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => e.key === 'Enter' && handleCardClick(result)}
                                >
                                    {/* Left: Info */}
                                    <div className="daftar-card-left">
                                        <div className="daftar-card-title">
                                            Tes-{String(history.length - idx).padStart(2, '0')} — {result.profile_name}
                                        </div>
                                        <div className="daftar-card-date">{result.created_at}</div>
                                        {/* Profile badges */}
                                        {result.dominant_profile && (
                                            <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                                                {result.dominant_profile.split('').map(letter => (
                                                    <span key={letter} style={{
                                                        background: profileColors[letter] || '#888',
                                                        color: 'white', borderRadius: '4px',
                                                        padding: '1px 7px', fontSize: '0.7rem',
                                                        fontWeight: 700, letterSpacing: '0.5px',
                                                    }}>{letter}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Right: Badge + Arrow */}
                                    <div className="daftar-card-right">
                                        <span className="daftar-badge-selesai">Selesai</span>
                                        {idx === 0 && (
                                            <span style={{
                                                background: '#eef9f2', color: '#16a34a',
                                                borderRadius: '4px', padding: '1px 7px',
                                                fontSize: '0.68rem', fontWeight: 700,
                                            }}>Terbaru</span>
                                        )}
                                        <ArrowRight />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

            </main>

            {/* ── Footer ── */}
            <Footer />
        </div>
    );
}
