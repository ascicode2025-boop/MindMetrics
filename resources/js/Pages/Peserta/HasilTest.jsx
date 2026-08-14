import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import WorkplaceSimulatorModal from '../../Component/Peserta/WorkplaceSimulatorModal';
import { discApi, auth } from '../../services/api';
import '../../../css/Footer.css';
import '../../../css/Peserta/Hasil.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.65" />
        </svg>
    );
}

function DualStarIcon() {
    return (
        <svg width="42" height="42" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
            <path d="M14 3l2.4 5.2L22 9l-4 3.8 1.1 5.5-4.6-2.8-4.6 2.8 1.1-5.5-4-3.8 5.6-.8L14 3z" fill="#a4e5ee" opacity="0.9" />
            <path d="M22 13l2.4 5.2L30 19l-4 3.8 1.1 5.5-4.6-2.8-4.6 2.8 1.1-5.5-4-3.8 5.6-.8L22 13z" fill="#257393" />
        </svg>
    );
}

function DiscPieChart({ d = 0, i = 0, s = 0, c = 0 }) {
    const total = d + i + s + c || 1;
    const slices = [
        { label: 'D', value: d, color: '#d94335' },
        { label: 'I', value: i, color: '#f5cb42' },
        { label: 'S', value: s, color: '#5cae76' },
        { label: 'C', value: c, color: '#468fb7' }
    ];
    let cumulativePercent = 0;
    const getCoords = (pct) => [Math.cos(2 * Math.PI * pct), Math.sin(2 * Math.PI * pct)];

    return (
        <div className="hasil-pie-wrapper">
            <svg viewBox="-1 -1 2 2" className="hasil-pie-svg">
                {slices.map((slice, idx) => {
                    const start    = cumulativePercent;
                    const pct      = slice.value / total;
                    cumulativePercent += pct;
                    const [sx, sy] = getCoords(start);
                    const [ex, ey] = getCoords(cumulativePercent);
                    const large    = pct > 0.5 ? 1 : 0;
                    return (
                        <path
                            key={idx}
                            d={`M 0 0 L ${sx} ${sy} A 1 1 0 ${large} 1 ${ex} ${ey} Z`}
                            fill={slice.color}
                        />
                    );
                })}
            </svg>
        </div>
    );
}

function AnimatedBar({ percent, color }) {
    return (
        <div className="hasil-disc-bar-track">
            <motion.div
                className="hasil-disc-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                style={{ background: color }}
            />
        </div>
    );
}

export default function HasilTest({ onNavigate }) {
    const [result,  setResult]  = useState(null);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState(null);
    const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

    const user = auth.getUser();

    useEffect(() => {
        let isMounted = true;

        // Safety timeout: ensure loading state never gets stuck forever
        const safetyTimer = setTimeout(() => {
            if (isMounted) setLoading(false);
        }, 4000);

        // 1. Try localStorage cache first for instantaneous rendering
        const cached = localStorage.getItem('disc_result');
        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                setResult(parsed);
                setLoading(false);
            } catch (e) {
                console.error('Invalid cache:', e);
            }
        }

        // 2. Fetch latest result from API to guarantee freshness
        discApi.getResult()
            .then(res => {
                if (!isMounted) return;
                if (res.data?.result) {
                    setResult(res.data.result);
                    localStorage.setItem('disc_result', JSON.stringify(res.data.result));
                    setError(null);
                } else if (!cached) {
                    setError('Belum ada hasil tes. Silakan kerjakan tes terlebih dahulu.');
                }
            })
            .catch((err) => {
                console.error('Fetch result error:', err);
                if (!isMounted) return;
                if (!cached) {
                    setError('Gagal memuat hasil tes. Silakan coba lagi.');
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                    clearTimeout(safetyTimer);
                }
            });

        return () => {
            isMounted = false;
            clearTimeout(safetyTimer);
        };
    }, []);

    // ─── Loading State ────────────────────────────────────────────────────────
    if (loading) {
        return (
            <div className="hasil-page">
                <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />
                <main className="hasil-main-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                            style={{ width: 48, height: 48, border: '4px solid #e2e8f0', borderTopColor: '#257393', borderRadius: '50%' }}
                        />
                        <p style={{ color: '#64748b', fontWeight: 600, fontSize: '0.95rem' }}>Memuat hasil tes...</p>
                    </motion.div>
                </main>
                <Footer />
            </div>
        );
    }

    // ─── Error / No Result State ──────────────────────────────────────────────
    if (error || !result) {
        return (
            <div className="hasil-page">
                <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />
                <main className="hasil-main-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center gap-4 text-center max-w-sm px-4"
                    >
                        <div style={{ fontSize: '3rem' }}>📋</div>
                        <h3 style={{ fontWeight: 700, color: '#0c233e', fontSize: '1.1rem' }}>
                            {error || 'Belum ada hasil tes'}
                        </h3>
                        <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
                            Kerjakan tes DISC terlebih dahulu untuk melihat hasil analisis kepribadianmu.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onNavigate && onNavigate('/peserta/dashboard')}
                            style={{
                                background: 'linear-gradient(to right, #4caac4, #257393)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '999px',
                                padding: '10px 28px',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                            }}
                        >
                            Kembali ke Dashboard
                        </motion.button>
                    </motion.div>
                </main>
                <Footer />
            </div>
        );
    }

    // ─── Render Result ────────────────────────────────────────────────────────
    const d = result.percent_d ?? 0;
    const i = result.percent_i ?? 0;
    const s = result.percent_s ?? 0;
    const c = result.percent_c ?? 0;

    const strengths = result.ai_strengths ?? [];
    const watchouts = result.ai_watchouts ?? [];
    const about     = result.ai_about     ?? '';
    const commStyle = result.ai_communication ?? '';

    // Split about into 2 paragraphs
    const aboutParts = about.split(/\n+/).filter(Boolean);

    return (
        <motion.div
            className="hasil-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* ── Background ── */}
            <div className="hasil-bg-glow" />
            {[
                { top: '80px',  right: '35%', w: '28px', color: '#FACC15', cls: 'star-anim-1' },
                { top: '140px', right: '24%', w: '26px', color: '#4ADE80', cls: 'star-anim-2' },
                { top: '70px',  right: '14%', w: '32px', color: '#38BDF8', cls: 'star-anim-3' },
                { top: '120px', right: '6%',  w: '30px', color: '#F87171', cls: 'star-anim-1' },
            ].map((s, i) => (
                <div key={i} className={`hasil-star-wrapper ${s.cls}`} style={{ top: s.top, right: s.right, width: s.w, height: s.w }}>
                    <StarShape color={s.color} />
                </div>
            ))}

            {/* ── Navbar ── */}
            <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />

            {/* ── Main Content ── */}
            <main className="hasil-main-container">

                {/* Hero Result Banner */}
                <motion.div
                    className="hasil-hero-section"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                >
                    <h1 className="hasil-hero-title">HASIL PROFIL DISC</h1>

                    <div className="hasil-result-card">
                        <div className="hasil-result-subtitle">Kepribadianmu adalah</div>
                        <div className="hasil-result-main-trait">{result.profile_name} ({result.dominant_profile})</div>
                        <div className="hasil-result-tagline">{result.profile_tagline}</div>
                    </div>

                    {result.profile_quote && (
                        <p className="hasil-hero-description" style={{ fontStyle: 'italic', color: '#3a7a94' }}>
                            "{result.profile_quote}"
                        </p>
                    )}
                </motion.div>

                {/* Middle Two Columns */}
                <motion.div
                    className="hasil-two-col-grid"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {/* Left: Pie Chart */}
                    <div className="hasil-card hasil-chart-container">
                        <h2 className="hasil-card-title">Diagram DISC</h2>
                        <DiscPieChart d={d} i={i} s={s} c={c} />
                        <div className="hasil-legend-row">
                            <div className="hasil-legend-item"><span className="hasil-legend-dot" style={{ background: '#d94335' }} />D {Math.round(d)}%</div>
                            <div className="hasil-legend-item"><span className="hasil-legend-dot" style={{ background: '#f5cb42' }} />I {Math.round(i)}%</div>
                            <div className="hasil-legend-item"><span className="hasil-legend-dot" style={{ background: '#5cae76' }} />S {Math.round(s)}%</div>
                            <div className="hasil-legend-item"><span className="hasil-legend-dot" style={{ background: '#468fb7' }} />C {Math.round(c)}%</div>
                        </div>
                    </div>

                    {/* Right: About */}
                    <div className="hasil-card">
                        <div className="hasil-about-wrapper">
                            <div className="hasil-about-content">
                                <h2 className="hasil-card-title">TENTANG DIRIMU</h2>
                                {aboutParts.length > 0 ? (
                                    aboutParts.map((para, idx) => (
                                        <p key={idx} className="hasil-about-text">{para}</p>
                                    ))
                                ) : (
                                    <p className="hasil-about-text">
                                        Kamu memiliki kepribadian yang unik berkarakter positif berdasarkan profil {result.profile_name}. Kamu bergerak cepat, dinamis, dan memiliki potensi besar untuk menginspirasi orang-orang di sekitarmu!
                                    </p>
                                )}
                            </div>
                            <img
                                src="/Assets/Prempuan.png"
                                alt="Ilustrasi Peserta Ceria"
                                className="hasil-about-img"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Section 3: Kekuatan Utama */}
                {strengths.length > 0 && (
                    <>
                        <motion.div
                            className="hasil-section-header"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.35 }}
                        >
                            KEKUATAN UTAMA
                        </motion.div>
                        <div className="hasil-strengths-grid">
                            {strengths.map((str, idx) => (
                                <motion.div
                                    key={idx}
                                    className="hasil-strength-card"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + idx * 0.1 }}
                                >
                                    <DualStarIcon />
                                    <div className="hasil-strength-body">
                                        <h3 className="hasil-strength-title">{str.title}</h3>
                                        <p className="hasil-strength-desc">{str.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}

                {/* Section 4: Bottom Grid */}
                <motion.div
                    className="hasil-bottom-grid"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    {/* Gaya Komunikasi */}
                    <div className="hasil-accent-card">
                        <h3 className="hasil-accent-card-title">GAYA KOMUNIKASI</h3>
                        <div className="hasil-subhead-row">
                            <span>💬</span>
                            <span>{result.profile_tagline}</span>
                        </div>
                        <p className="hasil-accent-text">
                            {commStyle || 'Kamu berkomunikasi dengan cara yang unik sesuai kepribadianmu.'}
                        </p>
                    </div>

                    {/* Hal yang Perlu Diperhatikan */}
                    <div className="hasil-accent-card">
                        <div className="hasil-accent-card-title">
                            <span>HAL YANG PERLU DIPERHATIKAN</span>
                            <span className="hasil-alert-icon-badge">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="11" fill="#e74c3c" />
                                    <path d="M12 7v6M12 16.5h.01" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                                </svg>
                            </span>
                        </div>
                        <ul className="hasil-bullets-list">
                            {watchouts.length > 0 ? (
                                watchouts.map((w, idx) => <li key={idx}>{w}</li>)
                            ) : (
                                <li>Terus tingkatkan kesadaran diri dan kembangkan potensi secara konsisten.</li>
                            )}
                        </ul>
                    </div>
                </motion.div>

                {/* Section 5: DISC Percentage Bars */}
                <motion.div
                    className="hasil-section-header"
                    style={{ marginTop: '48px', marginBottom: '28px' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    PERSENTASE DISC KAMU
                </motion.div>

                <motion.div
                    className="hasil-disc-percent-container"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 }}
                >
                    {[
                        { letter: 'D', label: 'Dominance',        sub: 'Tegas · Berani · Berorientasi hasil', pct: d, cls: 'circle-red',    color: '#d94335' },
                        { letter: 'I', label: 'Influence',         sub: 'Antusias · Komunikatif · Persuasif',  pct: i, cls: 'circle-yellow', color: '#f5cb42' },
                        { letter: 'S', label: 'Steadiness',        sub: 'Sabar · Suportif · Konsisten',        pct: s, cls: 'circle-green',  color: '#5cae76' },
                        { letter: 'C', label: 'Conscientiousness', sub: 'Analitis · Teliti · Sistematis',      pct: c, cls: 'circle-blue',   color: '#468fb7' },
                    ].map((trait) => (
                        <div key={trait.letter} className="hasil-disc-row">
                            <div className="hasil-disc-left">
                                <div className={`hasil-disc-circle ${trait.cls}`} />
                                <div className="hasil-disc-info">
                                    <div className="hasil-disc-trait-title">
                                        <span className="trait-letter">{trait.letter}</span> {trait.label}
                                    </div>
                                    <div className="hasil-disc-trait-sub">{trait.sub}</div>
                                </div>
                            </div>
                            <div className="hasil-disc-right">
                                <AnimatedBar percent={Math.round(trait.pct)} color={trait.color} />
                                <span className="hasil-disc-percent-text">{Math.round(trait.pct)}%</span>
                            </div>
                        </div>
                    ))}

                    {/* Explanatory Note */}
                    <div style={{
                        marginTop: '20px',
                        padding: '14px 18px',
                        background: 'rgba(255, 255, 255, 0.7)',
                        borderRadius: '12px',
                        border: '1px solid rgba(58, 122, 148, 0.15)',
                        fontSize: '13.5px',
                        color: '#4a607a',
                        lineHeight: '1.6'
                    }}>
                        <strong style={{ color: '#2b586c', fontWeight: '700' }}>💡 Penjelasan Persentase:</strong> Persentase di atas dihitung secara akurat dari 24 soal berdasarkan distribusi jawaban <em>MOST (Paling Mirip)</em> yang kamu pilih. Total akumulasi seluruh dimensi (D + I + S + C) berjumlah tepat <strong>100%</strong>, di mana persentase tertinggi menggambarkan gaya perilaku dominanmu.
                    </div>

                    {/* Action Buttons (Download PDF & Workplace Simulator) */}
                    <div className="hasil-pdf-btn-wrapper flex-wrap justify-center gap-3">
                        <motion.button
                            type="button"
                            className="hasil-btn-pdf"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onNavigate && onNavigate('/peserta/hasil-pdf')}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            <span>Unduh PDF</span>
                        </motion.button>

                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsSimulatorOpen(true)}
                            className="px-6 py-3.5 bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 text-cyan-300 border border-cyan-500/30 rounded-full font-black text-sm shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
                        >
                            <span>🎮 Uji Workplace Simulator</span>
                            <span>➔</span>
                        </motion.button>
                    </div>
                </motion.div>

            </main>

            {/* Workplace Simulator Modal */}
            <WorkplaceSimulatorModal
                isOpen={isSimulatorOpen}
                onClose={() => setIsSimulatorOpen(false)}
                userProfile={(result?.dominant_profile || 'D').split('')}
            />

            {/* ── Footer ── */}
            <Footer />
        </motion.div>
    );
}
