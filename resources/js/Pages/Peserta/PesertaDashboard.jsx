import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import MascotOnboarding from '../../Component/Peserta/MascotOnboarding';
import DiscCompatibilityModal from '../../Component/Peserta/DiscCompatibilityModal';
import WorkplaceSimulatorModal from '../../Component/Peserta/WorkplaceSimulatorModal';
import CareerMatchCard from '../../Component/Peserta/CareerMatchCard';
import DailyGrowthWidget from '../../Component/Peserta/DailyGrowthWidget';
import DiscGrowthChart from '../../Component/Peserta/DiscGrowthChart';
import { auth, discApi } from '../../services/api';
import '../../../css/Peserta/DashboardPeserta.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.6" />
        </svg>
    );
}

export default function PesertaDashboard({ pageData, onNavigate }) {
    const user = auth.getUser();
    const displayName = user?.name || 'Peserta';
    const [showInstructionModal, setShowInstructionModal] = useState(false);
    const [understood, setUnderstood] = useState(false);
    const [testHistory, setTestHistory] = useState([]);
    const [loadingHistory, setLoadingHistory] = useState(true);
    const [isCompModalOpen, setIsCompModalOpen] = useState(false);
    const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Handle quick features activation via navigation state or query params
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const openModalQuery = params.get('openModal');
        
        if (pageData?.openModal === 'compatibility' || openModalQuery === 'compatibility') {
            setIsCompModalOpen(true);
            if (openModalQuery) {
                const url = new URL(window.location.href);
                url.searchParams.delete('openModal');
                window.history.replaceState({}, document.title, url.pathname + url.search);
            }
        } else if (pageData?.openModal === 'simulator' || openModalQuery === 'simulator') {
            setIsSimulatorOpen(true);
            if (openModalQuery) {
                const url = new URL(window.location.href);
                url.searchParams.delete('openModal');
                window.history.replaceState({}, document.title, url.pathname + url.search);
            }
        }
    }, [pageData]);

    const latestDominantProfile = testHistory[0]?.dominant_profile || 'D';

    // Fetch user test history
    useEffect(() => {
        discApi.getHistory()
            .then((res) => {
                setTestHistory(res.data?.history ?? []);
            })
            .catch((err) => console.error('Failed to load test history:', err))
            .finally(() => setLoadingHistory(false));
    }, []);

    // Onboarding Mascot & Interactive Book State
    const [showMascotTour, setShowMascotTour] = useState(false);
    const [isBookOpen, setIsBookOpen] = useState(false);

    useEffect(() => {
        // Check if user has completed or dismissed mascot onboarding before
        const userId = user?.id || user?.email || 'guest';
        const storageKey = `mindmetrics_onboarded_${userId}`;
        const hasOnboarded = localStorage.getItem(storageKey);

        if (!hasOnboarded) {
            // Auto trigger mascot introduction pop-up ONLY for first-time login
            const timer = setTimeout(() => {
                setShowMascotTour(true);
            }, 600);
            return () => clearTimeout(timer);
        } else {
            setShowMascotTour(false);
        }
    }, [user?.id, user?.email]);

    const handleCloseOrCompleteOnboarding = () => {
        const userId = user?.id || user?.email || 'guest';
        const storageKey = `mindmetrics_onboarded_${userId}`;
        localStorage.setItem(storageKey, 'true');
        setShowMascotTour(false);
    };

    // Interactive Emote Burst State for Characters
    const [charEmotes, setCharEmotes] = useState([]);

    const handleCharacterClick = (e, charName) => {
        const newEmote = {
            id: Date.now() + Math.random(),
            text: charName === 'kiri' ? '💖' : '✨',
            x: charName === 'kiri' ? '24%' : '66%',
            y: 15
        };
        setCharEmotes(prev => [...prev.slice(-5), newEmote]);
    };

    const discTraits = [
        {
            letter: 'D',
            title: 'Dominance',
            subtitle: 'Bagaimana kamu menghadapi tantangan',
            description: 'Tegas & berorientasi pada hasil',
            color: '#ef4444'
        },
        {
            letter: 'I',
            title: 'Influence',
            subtitle: 'Bagaimana kamu memengaruhi orang lain',
            description: 'Antusias, komunikatif, persuasif.',
            color: '#f59e0b'
        },
        {
            letter: 'S',
            title: 'Steadiness',
            subtitle: 'Bagaimana kamu menghadapi perubahan',
            description: 'Sabar, suportif, konsisten.',
            color: '#10b981'
        },
        {
            letter: 'C',
            title: 'Conscientiousness',
            subtitle: 'Bagaimana kamu menghadapi aturan dan detail',
            description: 'Analitis, teliti, sistematis.',
            color: '#3b82f6'
        },
    ];

    const handleStartTest = () => {
        setShowInstructionModal(true);
    };

    const confirmStartTest = () => {
        setShowInstructionModal(false);
        if (onNavigate) {
            onNavigate('/peserta/tes');
        } else {
            window.location.href = '/peserta/tes';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#C4F5EC] via-[#D5FAF3] to-[#C8F7EF] flex flex-col justify-between relative overflow-x-hidden selection:bg-[#52bce3] selection:text-white peserta-dashboard-page">
            {/* Top Navigation */}
            <Navbar activeTab="dasbor" onNavigate={onNavigate} onSearch={(q) => setSearchQuery(q)} />

            {/* Decorative Soft Circular Glow Blob in Background */}
            <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.5, 0.35] }}
                transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                className="absolute -top-16 -right-16 w-[480px] h-[480px] rounded-full bg-white/50 filter blur-3xl pointer-events-none z-0"
            />

            {/* Decorative Floating Rotating Stars in Background */}
            <motion.div
                animate={{ rotate: 360, y: [0, -10, 0] }}
                transition={{ rotate: { repeat: Infinity, duration: 25, ease: "linear" }, y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
                className="absolute top-14 right-[38%] w-7 h-7 filter blur-[1px] pointer-events-none z-0 hidden md:block"
            >
                <StarShape color="#FACC15" />
            </motion.div>
            <motion.div
                animate={{ rotate: -360, y: [0, -12, 0] }}
                transition={{ rotate: { repeat: Infinity, duration: 30, ease: "linear" }, y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 } }}
                className="absolute top-28 right-[27%] w-7 h-7 filter blur-[1.5px] pointer-events-none z-0 hidden md:block"
            >
                <StarShape color="#4ADE80" />
            </motion.div>
            <motion.div
                animate={{ rotate: 360, y: [0, -8, 0] }}
                transition={{ rotate: { repeat: Infinity, duration: 20, ease: "linear" }, y: { repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.3 } }}
                className="absolute top-12 right-[17%] w-8 h-8 filter blur-[1.5px] pointer-events-none z-0 hidden md:block"
            >
                <StarShape color="#38BDF8" />
            </motion.div>

            {/* Main Content Area */}
            <motion.main
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-4 pb-10 w-full flex-1 relative z-10 peserta-main-container"
            >
                {/* Greeting Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="mb-6"
                >
                    <h1 className="peserta-heading-primary flex items-center gap-2">
                        <span>Halo, {displayName}!</span>
                        <motion.span
                            animate={{ rotate: [0, 20, -10, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
                            className="inline-block"
                        >
                            👋
                        </motion.span>
                    </h1>
                    <p className="peserta-heading-subtitle mt-1">
                        Siap untuk lebih mengenal kepribadianmu hari ini?
                    </p>
                </motion.div>

                {/* 🔍 Search Active Notification Banner */}
                {searchQuery.trim() && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[#257393]/30 shadow-md flex items-center justify-between gap-3"
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="text-lg">🔍</span>
                            <div>
                                <p className="text-[10px] font-extrabold text-[#257393] uppercase tracking-wider">Pencarian Dashboard Aktif</p>
                                <p className="text-xs font-bold text-slate-800">Menampilkan hasil untuk: <span className="text-[#257393]">"{searchQuery}"</span></p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-all cursor-pointer"
                        >
                            ✕ Clear
                        </button>
                    </motion.div>
                )}

                {/* Top Cards Grid (Kenali Dirimu & Progresmu) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
                    {/* Left Card: Kenali Dirimu */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:col-span-8 peserta-hero-card p-5 md:p-6 pt-7 sm:pt-8 relative flex flex-col sm:flex-row justify-between items-center gap-4 group"
                    >
                        {/* Text & CTA */}
                        <div className="sm:w-3/5 space-y-2.5 z-10">
                            <h2 className="peserta-card-title">
                                Kenali Dirimu
                            </h2>
                            <p className="peserta-card-desc leading-snug">
                                Lakukan Tes DISC dan temukan sisi unikmu.
                            </p>
                            <p className="peserta-card-desc leading-snug">
                                AI kami akan membantu menentukan hasilnya secara presisi.
                            </p>

                            <div className="pt-3">
                                <motion.button
                                    whileHover={{ scale: 1.06, boxShadow: "0 10px 22px rgba(40, 110, 125, 0.45)" }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleStartTest}
                                    className="peserta-btn-test cursor-pointer flex items-center gap-2"
                                >
                                    <span>Lakukan Tes</span>
                                    <motion.span
                                        animate={{ x: [0, 4, 0] }}
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                    >
                                        ➔
                                    </motion.span>
                                </motion.button>
                            </div>
                        </div>

                        {/* Right Characters Illustration with Interactive Motion */}
                        <div className="sm:w-2/5 flex items-end justify-center gap-2 sm:gap-3 z-10 relative h-48 sm:h-52 shrink-0 select-none pt-6">
                            {/* Floating Speech Bubble Pill */}
                            <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                                className="absolute top-0 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-md border border-[#398FA7]/25 text-[10px] font-extrabold text-[#257393] whitespace-nowrap z-30 pointer-events-none flex items-center gap-1"
                            >
                                <span className="animate-pulse">✨</span>
                                <span>Klik kami!</span>
                            </motion.div>

                            {/* Floating Emote Burst Notifications */}
                            <AnimatePresence>
                                {charEmotes.map(emote => (
                                    <motion.span
                                        key={emote.id}
                                        initial={{ opacity: 1, y: 0, scale: 0.6 }}
                                        animate={{ opacity: 0, y: -55, scale: 1.5, rotate: [0, 15, -15, 0] }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        style={{ left: emote.x, top: `${emote.y}px`, position: 'absolute', zIndex: 50 }}
                                        className="pointer-events-none text-2xl select-none filter drop-shadow-md"
                                    >
                                        {emote.text}
                                    </motion.span>
                                ))}
                            </AnimatePresence>

                            {/* Character 1 (Perempuan Kiri) */}
                            <motion.img
                                src="/Assets/PrempuanKiri.png"
                                alt="Perempuan Kiri"
                                animate={{ y: [0, -6, 0], rotate: [0, 1.2, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                whileHover={{ scale: 1.05, y: -6, rotate: 2, filter: 'drop-shadow(0 10px 16px rgba(37, 115, 147, 0.25))' }}
                                whileTap={{ scale: 0.94 }}
                                onClick={(e) => handleCharacterClick(e, 'kiri')}
                                className="h-38 sm:h-42 w-auto object-contain drop-shadow-sm mr-1 sm:mr-2 z-10 cursor-pointer transition-all"
                                title="Klik aku untuk mendapatkan cinta! 💖"
                            />

                            {/* Character 2 (Perempuan Kanan) */}
                            <motion.img
                                src="/Assets/PrempuanKanan.png"
                                alt="Perempuan Kanan"
                                animate={{ y: [0, -8, 0], rotate: [0, -1.5, 0] }}
                                transition={{ repeat: Infinity, duration: 4.5, delay: 0.4, ease: "easeInOut" }}
                                whileHover={{ scale: 1.05, y: -6, rotate: -2, filter: 'drop-shadow(0 10px 16px rgba(37, 115, 147, 0.25))' }}
                                whileTap={{ scale: 0.94 }}
                                onClick={(e) => handleCharacterClick(e, 'kanan')}
                                className="h-38 sm:h-42 w-auto object-contain drop-shadow-sm z-0 cursor-pointer transition-all"
                                title="Klik aku untuk kilauan bintang! ✨"
                            />
                        </div>
                    </motion.div>

                    {/* Right Card: Progresmu */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        whileHover={{ y: -4 }}
                        className="lg:col-span-4 peserta-hero-card p-5 md:p-6 flex flex-col items-center justify-between text-center min-h-[220px]"
                    >
                        <h2 className="peserta-card-title">
                            Progresmu
                        </h2>

                        <div className="my-auto py-2">
                            <span className="peserta-stat-num">
                                {loadingHistory ? '...' : testHistory.length}
                            </span>{' '}
                            <span className="peserta-stat-unit">
                                kali
                            </span>
                        </div>

                        {testHistory.length > 0 ? (
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => onNavigate && onNavigate('/peserta/daftar-hasil')}
                                className="w-full py-2 px-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-xs font-bold shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            >
                                <span>🎉 {testHistory.length} Tes Selesai — Lihat Hasil</span>
                            </motion.button>
                        ) : (
                            <div className="w-full peserta-stat-badge text-center select-none font-bold">
                                Belum ada Percobaan
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Bottom 2x2 DISC Trait Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {discTraits
                        .filter(trait => {
                            if (!searchQuery.trim()) return true;
                            const q = searchQuery.toLowerCase();
                            return trait.title.toLowerCase().includes(q) ||
                                   trait.subtitle.toLowerCase().includes(q) ||
                                   trait.description.toLowerCase().includes(q) ||
                                   trait.letter.toLowerCase().includes(q);
                        })
                        .map((trait, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                            whileHover={{ y: -6, scale: 1.02 }}
                            className="peserta-disc-card group cursor-pointer"
                        >
                            {/* Circle Letter Badge */}
                            <motion.div
                                whileHover={{ scale: 1.15, rotate: 10 }}
                                className="peserta-disc-badge"
                            >
                                {trait.letter}
                            </motion.div>

                            {/* Info Text */}
                            <div>
                                <h3 className="peserta-disc-title group-hover:text-[#257393] transition-colors flex items-center gap-1.5">
                                    <span>{trait.title}</span>
                                </h3>
                                <p className="peserta-disc-subtitle">
                                    {trait.subtitle}
                                </p>
                                <p className="peserta-disc-detail">
                                    {trait.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Section: Bagaimana Langkahnya? (Teal Banner) */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="peserta-step-banner my-8 text-white relative overflow-hidden"
                >
                    {/* Top Pill Badge */}
                    <div className="flex justify-center mb-5">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="peserta-step-pill"
                        >
                            Bagaimana Langkahnya?
                        </motion.div>
                    </div>

                    {/* 3 Step Cards Row */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
                        {/* Step 1 */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="peserta-step-box w-full max-w-[180px]"
                        >
                            <span className="peserta-step-num">
                                01
                            </span>
                            <h3 className="peserta-step-title">
                                Jawab
                            </h3>
                            <p className="peserta-step-desc">
                                24 Soal tentang dirimu
                            </p>
                        </motion.div>

                        {/* Arrow 1 */}
                        <svg className="w-8 h-8 text-white hidden md:block shrink-0 opacity-90 peserta-arrow-anim" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.1761 0.0599915L22.7576 7.34276e-06L22.7875 2.29075L25.0783 2.26076L25.1083 4.5515L27.399 4.52151L27.429 6.81225L29.7198 6.78226L29.7497 9.073L32.0405 9.04301L32.0705 11.3338L34.3612 11.3038L34.3912 13.5945L36.682 13.5645L36.712 15.8553L39.0027 15.8253L39.0327 18.116L41.3234 18.086L41.3834 22.6675L39.0927 22.6975L39.1227 24.9882L36.8319 25.0182L36.8619 27.309L34.5712 27.339L34.6012 29.6297L32.3104 29.6597L32.3404 31.9504L30.0497 31.9804L30.0797 34.2712L27.7889 34.3012L27.8189 36.5919L25.5282 36.6219L25.5582 38.9126L23.2674 38.9426L23.2974 41.2334L18.7159 41.2934L18.566 29.8397L0.240016 30.0796L7.91324e-05 11.7536L18.326 11.5137L18.1761 0.0599915ZM22.8775 9.16298L22.9675 16.0352L4.64155 16.2751L4.76152 25.4381L23.0875 25.1982L23.1774 32.0704L25.4682 32.0404L25.4382 29.7497L27.7289 29.7197L27.6989 27.4289L29.9897 27.399L29.9597 25.1082L32.2504 25.0782L32.2204 22.7875L34.5112 22.7575L34.4512 18.176L32.1605 18.206L32.1305 15.9152L29.8397 15.9452L29.8097 13.6545L27.519 13.6845L27.489 11.3937L25.1983 11.4237L25.1683 9.13299L22.8775 9.16298Z" fill="currentColor"/>
                        </svg>

                        <svg className="w-5 h-5 text-white block md:hidden shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>

                        {/* Step 2 */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="peserta-step-box w-full max-w-[180px]"
                        >
                            <span className="peserta-step-num">
                                02
                            </span>
                            <h3 className="peserta-step-title">
                                Analisis
                            </h3>
                            <p className="peserta-step-desc">
                                AI menganalisis responmu
                            </p>
                        </motion.div>

                        {/* Arrow 2 */}
                        <svg className="w-8 h-8 text-white hidden md:block shrink-0 opacity-90 peserta-arrow-anim-delay" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.1761 0.0599915L22.7576 7.34276e-06L22.7875 2.29075L25.0783 2.26076L25.1083 4.5515L27.399 4.52151L27.429 6.81225L29.7198 6.78226L29.7497 9.073L32.0405 9.04301L32.0705 11.3338L34.3612 11.3038L34.3912 13.5945L36.682 13.5645L36.712 15.8553L39.0027 15.8253L39.0327 18.116L41.3234 18.086L41.3834 22.6675L39.0927 22.6975L39.1227 24.9882L36.8319 25.0182L36.8619 27.309L34.5712 27.339L34.6012 29.6297L32.3104 29.6597L32.3404 31.9504L30.0497 31.9804L30.0797 34.2712L27.7889 34.3012L27.8189 36.5919L25.5282 36.6219L25.5582 38.9126L23.2674 38.9426L23.2974 41.2334L18.7159 41.2934L18.566 29.8397L0.240016 30.0796L7.91324e-05 11.7536L18.326 11.5137L18.1761 0.0599915ZM22.8775 9.16298L22.9675 16.0352L4.64155 16.2751L4.76152 25.4381L23.0875 25.1982L23.1774 32.0704L25.4682 32.0404L25.4382 29.7497L27.7289 29.7197L27.6989 27.4289L29.9897 27.399L29.9597 25.1082L32.2504 25.0782L32.2204 22.7875L34.5112 22.7575L34.4512 18.176L32.1605 18.206L32.1305 15.9152L29.8397 15.9452L29.8097 13.6545L27.519 13.6845L27.489 11.3937L25.1983 11.4237L25.1683 9.13299L22.8775 9.16298Z" fill="currentColor"/>
                        </svg>

                        <svg className="w-5 h-5 text-white block md:hidden shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>

                        {/* Step 3 */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="peserta-step-box w-full max-w-[180px]"
                        >
                            <span className="peserta-step-num">
                                03
                            </span>
                            <h3 className="peserta-step-title">
                                Dapatkan
                            </h3>
                            <p className="peserta-step-desc">
                                Unduh hasil tes DISC mu
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Section: Yang akan kamu dapatkan */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="my-8"
                >
                    <h2 className="peserta-section-title mb-4">
                        Yang akan kamu dapatkan
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {/* Card 1: Profil DISC */}
                        <motion.div
                            whileHover={{ y: -5, boxShadow: '0 10px 24px rgba(34, 197, 94, 0.15)' }}
                            className="peserta-benefit-card flex flex-col justify-between cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg className="w-6.5 h-6.5" viewBox="0 0 24 24" fill="none">
                                        <rect x="3" y="12" width="4" height="8" rx="1" fill="#22c55e" />
                                        <rect x="10" y="6" width="4" height="14" rx="1" fill="#dc2626" />
                                        <rect x="17" y="3" width="4" height="17" rx="1" fill="#2563eb" />
                                    </svg>
                                </div>
                                <h3 className="peserta-benefit-title">
                                    Profil DISC
                                </h3>
                            </div>
                            <p className="peserta-benefit-desc">
                                Temukan dominasi kepribadianmu
                            </p>
                        </motion.div>

                        {/* Card 2: Kekuatan */}
                        <motion.div
                            whileHover={{ y: -5, boxShadow: '0 10px 24px rgba(245, 158, 11, 0.15)' }}
                            className="peserta-benefit-card flex flex-col justify-between cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg className="w-6.5 h-6.5 text-[#f59e0b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h3 className="peserta-benefit-title">
                                    Kekuatan
                                </h3>
                            </div>
                            <p className="peserta-benefit-desc">
                                Apa yang secara alami mendorong dirimu
                            </p>
                        </motion.div>

                        {/* Card 3: Komunikasi */}
                        <motion.div
                            whileHover={{ y: -5, boxShadow: '0 10px 24px rgba(59, 130, 246, 0.15)' }}
                            className="peserta-benefit-card flex flex-col justify-between cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg className="w-6.5 h-6.5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="#cbd5e1" />
                                        <circle cx="8" cy="10" r="1.2" fill="#475569" />
                                        <circle cx="12" cy="10" r="1.2" fill="#475569" />
                                        <circle cx="16" cy="10" r="1.2" fill="#475569" />
                                    </svg>
                                </div>
                                <h3 className="peserta-benefit-title">
                                    Komunikasi
                                </h3>
                            </div>
                            <p className="peserta-benefit-desc">
                                Belajar bagaimana kamu berinteraksi
                            </p>
                        </motion.div>
                    </div>

                    {/* ── Personalised Insights (Only shown when user has at least 1 test history) ── */}
                    {testHistory.length > 0 && (
                        <>
                            {/* Feature 1: Daily Growth Tip Widget */}
                            <div className="mt-6">
                                <DailyGrowthWidget dominantProfile={latestDominantProfile} />
                            </div>

                            {/* Feature 2: Compatibility Check Banner Row */}
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.2 }}
                                className="mt-5 p-5 rounded-3xl bg-white border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 hover:shadow-md transition-all"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-100 text-rose-500 flex items-center justify-center text-xl font-bold border border-rose-200/60 shadow-2xs">
                                        💖
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">Cek Kompatibilitas Tim & Pasangan</h3>
                                        <p className="text-xs text-slate-500 font-medium">Bandingkan gayamu ({latestDominantProfile}) dengan rekan kerja atau pasanganmu!</p>
                                    </div>
                                </div>
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setIsCompModalOpen(true)}
                                    className="px-5 py-2.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-extrabold rounded-full shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                                >
                                    <span>💡 Cek Kompatibilitas</span>
                                    <span>➔</span>
                                </motion.button>
                            </motion.div>

                            {/* Feature 2.5: Workplace Scenario Simulator Banner */}
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                className="mt-4 p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 border border-slate-800 shadow-md text-white flex flex-col sm:flex-row items-center justify-between gap-4 hover:shadow-lg transition-all"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center text-2xl font-bold shadow-inner">
                                        🎮
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-extrabold text-white text-sm sm:text-base">Workplace Scenario Simulator</h3>
                    
                                        </div>
                                        <p className="text-xs text-slate-300 font-medium">Uji naluri kepemimpinan & keselarasan respon kerjamu secara interaktif!</p>
                                    </div>
                                </div>
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setIsSimulatorOpen(true)}
                                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white text-xs font-black rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                                >
                                    <span>🚀 Mulai Simulasi Kerja</span>
                                    <span>➔</span>
                                </motion.button>
                            </motion.div>

                            {/* Feature 3: Career & Leadership Match Radar */}
                            <div className="mt-5">
                                <CareerMatchCard dominantProfile={latestDominantProfile} />
                            </div>

                            {/* Feature 4: Disc Growth History Chart */}
                            <DiscGrowthChart history={testHistory} />
                        </>
                    )}
                </motion.div>
            </motion.main>

            {/* Footer */}
            <Footer />

            {/* Modals */}
            <DiscCompatibilityModal
                isOpen={isCompModalOpen}
                onClose={() => setIsCompModalOpen(false)}
                userProfile={latestDominantProfile}
            />

            <WorkplaceSimulatorModal
                isOpen={isSimulatorOpen}
                onClose={() => setIsSimulatorOpen(false)}
                userProfile={latestDominantProfile.split('')}
            />

            {/* Mascot Introduction & Saved Book Guide Component */}
            <MascotOnboarding
                isOpen={showMascotTour}
                onClose={handleCloseOrCompleteOnboarding}
                onComplete={handleCloseOrCompleteOnboarding}
                isBookOpen={isBookOpen}
                onCloseBook={() => setIsBookOpen(false)}
                onOpenBook={() => setIsBookOpen(true)}
            />

            {/* Instruction Popup Modal Presisi dengan Maskot MetricBot Interaktif */}
            <AnimatePresence>
                {showInstructionModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#071626]/75 backdrop-blur-md z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                        onClick={() => setShowInstructionModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.85, y: 25, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 25, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 320, damping: 25 }}
                            className="bg-white rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-100 relative flex flex-col my-auto overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* ── Header Bar with Integrated Close Button ── */}
                            <div className="bg-gradient-to-r from-[#257393] via-[#398FA7] to-[#5BBAD1] px-5 py-3.5 flex items-center justify-between text-white shadow-sm">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm">📋</span>
                                    <span className="font-extrabold text-xs tracking-wider uppercase">Instruksi Pengerjaan Soal</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowInstructionModal(false)}
                                    className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center font-bold text-xs transition-all cursor-pointer backdrop-blur-sm"
                                    title="Tutup"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* ── Mascot Banner ── */}
                            <div className="px-5 pt-5 pb-2 sm:px-6">
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#E8F8FA] via-[#e0f4f7] to-[#d0f1f7] border border-[#398FA7]/25 flex items-center gap-3.5 relative overflow-hidden shadow-xs">
                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                                        whileHover={{ scale: 1.08, rotate: 3 }}
                                        className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-white shadow-md border-2 border-white flex items-center justify-center shrink-0 overflow-hidden p-1 cursor-pointer"
                                    >
                                        <img
                                            src="/Assets/mascot_metricbot.jpg"
                                            alt="MetricBot Mascot"
                                            className="w-full h-full object-contain"
                                        />
                                    </motion.div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                                            <div className="inline-flex items-center gap-1 bg-white/90 px-2 py-0.5 rounded-full border border-[#257393]/20 shadow-2xs">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                                                <span className="text-[9px] font-extrabold text-[#257393] uppercase tracking-wider">MetricBot 🤖</span>
                                            </div>
                                            <div className="inline-flex items-center gap-1 bg-cyan-100/90 px-2 py-0.5 rounded-full text-[9px] font-extrabold text-[#257393] border border-cyan-200">
                                                ⏱️ Estimasi Waktu: 15–20 Menit
                                            </div>
                                        </div>
                                        <p className="text-sm font-bold text-gray-800 leading-snug">
                                            Ikuti <span className="text-[#257393]">4 langkah</span> berikut sebelum memulai tes!
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* ── Vertical Stepper Timeline ── */}
                            <div className="px-5 py-4 sm:px-6">
                                <div className="relative">
                                    {/* Timeline connector line */}
                                    <div className="absolute left-[17px] top-[20px] bottom-[20px] w-[2px] bg-gradient-to-b from-[#257393] via-[#5BBAD1] to-[#FACC15] rounded-full" />

                                    {/* Step 1 */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="flex items-start gap-3.5 mb-5 relative"
                                    >
                                        <div className="w-[36px] h-[36px] rounded-full bg-[#257393] text-white flex items-center justify-center shrink-0 text-xs font-extrabold shadow-md z-10 border-2 border-white">
                                            1
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <p className="text-sm font-bold text-gray-800 leading-snug">
                                                📖 Baca Pernyataan
                                            </p>
                                            <p className="text-[11px] text-gray-500 font-medium mt-0.5 leading-relaxed">
                                                Baca setiap kelompok pernyataan dengan teliti dan penuh perhatian.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Step 2 */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="flex items-start gap-3.5 mb-5 relative"
                                    >
                                        <div className="w-[36px] h-[36px] rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 text-xs font-extrabold shadow-md z-10 border-2 border-white">
                                            2
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <p className="text-sm font-bold text-gray-800 leading-snug">
                                                ✅ Pilih MOST
                                            </p>
                                            <p className="text-[11px] text-gray-500 font-medium mt-0.5 leading-relaxed">
                                                Pilih <strong className="text-emerald-600">1 pernyataan</strong> yang <strong className="text-emerald-600 uppercase">PALING SESUAI</strong> dengan diri Anda.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Step 3 */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="flex items-start gap-3.5 mb-5 relative"
                                    >
                                        <div className="w-[36px] h-[36px] rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 text-xs font-extrabold shadow-md z-10 border-2 border-white">
                                            3
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <p className="text-sm font-bold text-gray-800 leading-snug">
                                                ❌ Pilih LEAST
                                            </p>
                                            <p className="text-[11px] text-gray-500 font-medium mt-0.5 leading-relaxed">
                                                Pilih <strong className="text-rose-600">1 pernyataan</strong> yang <strong className="text-rose-600 uppercase">PALING TIDAK SESUAI</strong> dengan diri Anda.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Step 4 */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="flex items-start gap-3.5 relative"
                                    >
                                        <div className="w-[36px] h-[36px] rounded-full bg-amber-400 text-white flex items-center justify-center shrink-0 text-xs font-extrabold shadow-md z-10 border-2 border-white">
                                            4
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <p className="text-sm font-bold text-gray-800 leading-snug">
                                                ⚡ Jawab Spontan & Jujur
                                            </p>
                                            <p className="text-[11px] text-gray-500 font-medium mt-0.5 leading-relaxed">
                                                Jawab secara spontan dan jujur — <em className="text-amber-700 font-semibold">tidak ada jawaban benar atau salah!</em>
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>

                            {/* ── Confirmation Footer ── */}
                            <div className="px-5 pb-5 sm:px-6 flex flex-col gap-3">
                                {/* Checkbox Confirmation */}
                                <div
                                    className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center gap-3 cursor-pointer transition-all select-none"
                                    onClick={() => setUnderstood(!understood)}
                                >
                                    <motion.div
                                        whileTap={{ scale: 0.85 }}
                                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all shrink-0 ${
                                            understood ? 'bg-[#257393] border-[#257393] text-white shadow-xs' : 'border-slate-400 bg-white'
                                        }`}
                                    >
                                        {understood && (
                                            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </motion.div>
                                    <span className="text-xs font-extrabold text-slate-800 leading-tight">
                                        Saya telah memahami instruksi pengerjaan.
                                    </span>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => setShowInstructionModal(false)}
                                        className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-full transition-all cursor-pointer border border-slate-200/80 active:scale-95"
                                    >
                                        Batal
                                    </button>

                                    <motion.button
                                        whileHover={{ scale: understood ? 1.03 : 1 }}
                                        whileTap={{ scale: understood ? 0.96 : 1 }}
                                        type="button"
                                        disabled={!understood}
                                        onClick={confirmStartTest}
                                        className={`flex-1 py-2.5 px-4 text-xs font-extrabold rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                            understood
                                                ? 'bg-gradient-to-r from-[#5BBAD1] to-[#257393] hover:from-[#4caac4] hover:to-[#1b5368] text-white shadow-md hover:shadow-lg'
                                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                        }`}
                                    >
                                        <span>Mulai Tes</span>
                                        <span>➔</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
