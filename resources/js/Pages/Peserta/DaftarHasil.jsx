import React from 'react';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import '../../../css/Footer.css';
import '../../../css/Peserta/DaftarHasil.css';

/* ── Floating Star SVG ── */
function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
            <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={color}
                opacity="0.7"
            />
        </svg>
    );
}

/* ── Arrow Icon ── */
function ArrowRight() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="#257393" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
        </svg>
    );
}

/* ── Data dummy daftar hasil tes ── */
const DUMMY_RESULTS = [
    { id: 1, name: 'Tes-01', date: '08/08/2026', status: 'selesai' },
    { id: 2, name: 'Tes-02', date: '08/08/2026', status: 'selesai' },
    { id: 3, name: 'Tes-03', date: '08/08/2026', status: 'selesai' },
    { id: 4, name: 'Tes-04', date: '08/08/2026', status: 'selesai' },
];

/* ── Floating stars config ── */
const STARS = [
    { top: '90px',  left: '52%',  size: '28px', color: '#FACC15', anim: 'daftar-star-anim-1' },
    { top: '75px',  left: '62%',  size: '22px', color: '#4ADE80', anim: 'daftar-star-anim-2' },
    { top: '105px', left: '73%',  size: '30px', color: '#38BDF8', anim: 'daftar-star-anim-3' },
    { top: '80px',  left: '83%',  size: '24px', color: '#F87171', anim: 'daftar-star-anim-1' },
    { top: '110px', left: '91%',  size: '26px', color: '#c084fc', anim: 'daftar-star-anim-2' },
];

export default function DaftarHasil({ onNavigate }) {
    const handleCardClick = (result) => {
        if (onNavigate) onNavigate('/peserta/hasil-tes', { resultId: result.id });
    };

    return (
        <div className="daftar-page">

            {/* ── Floating Stars ── */}
            {STARS.map((s, i) => (
                <div
                    key={i}
                    className={`daftar-star ${s.anim}`}
                    style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
                >
                    <StarShape color={s.color} />
                </div>
            ))}

            {/* ── Navbar ── */}
            <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />

            {/* ── Main Content ── */}
            <main className="daftar-main">

                {/* Heading */}
                <div className="daftar-heading-wrap">
                    <h1 className="daftar-heading">Lihat Daftar Hasil Tesmu Disini</h1>
                </div>

                {/* List */}
                {DUMMY_RESULTS.length === 0 ? (
                    <div className="daftar-empty">
                        Belum ada hasil tes yang tersedia.
                    </div>
                ) : (
                    <div className="daftar-list">
                        {DUMMY_RESULTS.map((result) => (
                            <div
                                key={result.id}
                                className="daftar-card"
                                onClick={() => handleCardClick(result)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => e.key === 'Enter' && handleCardClick(result)}
                            >
                                {/* Kiri: Nama + Tanggal */}
                                <div className="daftar-card-left">
                                    <div className="daftar-card-title">{result.name}</div>
                                    <div className="daftar-card-date">{result.date}</div>
                                </div>

                                {/* Kanan: Badge + Arrow */}
                                <div className="daftar-card-right">
                                    <span className={
                                        result.status === 'selesai'
                                            ? 'daftar-badge-selesai'
                                            : 'daftar-badge-proses'
                                    }>
                                        {result.status === 'selesai' ? 'Selesai' : 'Proses'}
                                    </span>
                                    <ArrowRight />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </main>

            {/* ── Footer ── */}
            <Footer />
        </div>
    );
}
