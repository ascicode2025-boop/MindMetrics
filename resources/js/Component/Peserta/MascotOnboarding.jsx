import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tourSteps = [
    {
        id: 1,
        chapter: 'BAB 1: Pengenalan & Selamat Datang',
        title: 'Halo! Selamat Datang di MindMetrics!',
        subtitle: 'Perkenalan Maskot & Pemandu Resmimu',
        badge: 'Langkah 1 dari 4',
        characterImg: '/Assets/mascot_metricbot.jpg',
        characterType: 'mascot',
        mascotName: 'MetricBot 🤖',
        description: 'Aku MetricBot, maskot dan pemandu resmimu di MindMetrics! Senang sekali bisa menyambutmu. Dasbor ini adalah pusat navigasi utama untuk mengukur dan memahami potensi kepribadianmu secara ilmiah.',
        tip: '💡 Tip: Dasbor ini dirancang interaktif untuk memudahkan perjalanan asesmen psikologimu.',
        accentColor: '#398FA7',
        bgGradient: 'from-[#E8F8FA] to-[#d0f1f7]'
    },
    {
        id: 2,
        chapter: 'BAB 2: Panduan Asesmen DISC',
        title: 'Kenali 4 Tipe Kepribadian DISC',
        subtitle: 'Asesmen Psikotes Presisi',
        badge: 'Langkah 2 dari 4',
        characterImg: '/Assets/PrempuanKanan.png',
        characterType: 'person',
        mascotName: 'Alya',
        description: 'Klik tombol "Lakukan Tes" di dasbor untuk memulai 24 soal. Tes ini mengukur 4 tipe utama: Dominance (D), Influence (I), Steadiness (S), & Conscientiousness (C).',
        tip: '⚡ Jawablah secara spontan dan jujur sesuai dengan kondisi dirimu saat ini.',
        accentColor: '#f59e0b',
        bgGradient: 'from-amber-50 to-orange-100/60'
    },
    {
        id: 3,
        chapter: 'BAB 3: Analisis AI & Laporan',
        title: 'Analisis AI Instan & Laporan PDF',
        subtitle: 'Hasil Evaluasi Komprehensif',
        badge: 'Langkah 3 dari 4',
        characterImg: '/Assets/PrempuanKiri.png',
        characterType: 'person',
        mascotName: 'Sintia',
        description: 'Setelah tes selesai, sistem AI cerdas MindMetrics mengkalkulasi skormu secara real-time, menampilkan grafik kepribadian radar visual, serta laporan analitis PDF yang dapat diunduh.',
        tip: '📄 Laporan hasil dan sertifikat dapat diakses kapan saja melalui menu "Daftar Hasil".',
        accentColor: '#10b981',
        bgGradient: 'from-emerald-50 to-teal-100/60'
    },
    {
        id: 4,
        chapter: 'BAB 4: Penutup & Buku Panduan',
        title: 'Buku Panduan Tersimpan Otomatis',
        subtitle: 'Akses Kapan Saja & Di Mana Saja',
        badge: 'Langkah 4 dari 4',
        characterImg: '/Assets/mascot_metricbot.jpg',
        characterType: 'mascot',
        mascotName: 'MetricBot 🤖',
        description: 'Selamat! Kamu telah menyelesaikan perkenalan ini. Seluruh halaman buku panduan ini tersimpan otomatis dan bisa dibuka kembali kapan saja lewat tombol "📖 Buku Panduan" di dasbor.',
        tip: '🎉 Klik "Selesai & Jelajah" untuk langsung memulai tes kepribadian pertamamu!',
        accentColor: '#8b5cf6',
        bgGradient: 'from-purple-50 to-indigo-100/60'
    }
];

export default function MascotOnboarding({
    isOpen,
    onClose,
    onComplete,
    isBookOpen,
    onCloseBook,
    onOpenBook
}) {
    const [currentStep, setCurrentStep] = useState(0);
    
    // Book Page Index: 0 = COVER BUKU, 1..4 = Halaman Isi
    const [bookPageIndex, setBookPageIndex] = useState(0);
    const [isTabHovered, setIsTabHovered] = useState(false);
    const [isLockedOpen, setIsLockedOpen] = useState(false);

    const handleNextStep = () => {
        if (currentStep < tourSteps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            if (onComplete) onComplete();
            if (onClose) onClose();
        }
    };

    const handlePrevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleSkip = () => {
        if (onComplete) onComplete();
        if (onClose) onClose();
    };

    const activeStepData = tourSteps[currentStep];
    const isCover = bookPageIndex === 0;
    const activeBookPageData = isCover ? null : tourSteps[bookPageIndex - 1];

    return (
        <>
            {/* ======================================================== */}
            {/* 1. FIRST-TIME MASCOT TOUR POPUP MODAL                      */}
            {/* ======================================================== */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#0d233f]/70 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                        onClick={handleSkip}
                    >
                        <motion.div
                            initial={{ scale: 0.88, y: 25, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.88, y: 25, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 320, damping: 26 }}
                            className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-white/80 relative flex flex-col my-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Top Accent Header Bar */}
                            <div className="bg-gradient-to-r from-[#257393] via-[#398FA7] to-[#5BBAD1] px-4 sm:px-6 py-3 flex items-center justify-between text-white shadow-sm shrink-0">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-xs sm:text-sm shadow-xs border border-white/20">
                                        🤖
                                    </div>
                                    <span className="font-extrabold text-[11px] sm:text-xs tracking-wider uppercase">Tur Perkenalan Dasbor</span>
                                </div>
                                <span className="text-[9px] sm:text-[10px] font-extrabold bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-white/30 shrink-0">
                                    {activeStepData.badge}
                                </span>
                            </div>

                            {/* Modal Content */}
                            <div className="p-4 sm:p-7 flex flex-col gap-4 sm:gap-5 flex-1">
                                {/* Character Illustration Header Banner */}
                                <div className={`p-3 sm:p-4 rounded-2xl bg-gradient-to-br ${activeStepData.bgGradient} border border-[#398FA7]/20 flex items-center gap-3 sm:gap-4 relative overflow-hidden shadow-xs`}>
                                    {/* Real Character Avatar Illustration */}
                                    <motion.div 
                                        key={activeStepData.id}
                                        initial={{ scale: 0.7, y: 10 }}
                                        animate={{ scale: 1, y: 0 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 20 }}
                                        className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-white shadow-md border-2 border-white flex items-center justify-center shrink-0 relative overflow-hidden p-1"
                                    >
                                        <img 
                                            src={activeStepData.characterImg} 
                                            alt={activeStepData.mascotName} 
                                            className="w-full h-full object-contain filter drop-shadow-sm" 
                                        />
                                        <span className="absolute bottom-0 inset-x-0 text-[7px] sm:text-[8px] font-extrabold bg-[#257393] text-white text-center py-0.5 opacity-90 uppercase truncate">
                                            {activeStepData.mascotName}
                                        </span>
                                    </motion.div>

                                    {/* Speech Bubble Header */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                            <span className="text-[9px] sm:text-[10px] font-extrabold text-[#257393] uppercase tracking-wider bg-white/80 px-2 py-0.5 rounded-full border border-[#257393]/20">
                                                Pemandu Resmimu
                                            </span>
                                        </div>
                                        <h3 className="font-extrabold text-gray-900 text-sm sm:text-lg leading-snug">
                                            {activeStepData.title}
                                        </h3>
                                        <p className="text-[11px] sm:text-xs text-gray-600 font-semibold mt-0.5">
                                            {activeStepData.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Step Description Body */}
                                <div className="space-y-2.5">
                                    <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                                        {activeStepData.description}
                                    </p>
                                    <div className="p-2.5 sm:p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] sm:text-xs font-semibold text-slate-700 flex items-start gap-2">
                                        <span>{activeStepData.tip}</span>
                                    </div>
                                </div>

                                {/* Progress Dots Indicator */}
                                <div className="flex items-center justify-center gap-2 pt-1">
                                    {tourSteps.map((step, idx) => (
                                        <button
                                            key={step.id}
                                            onClick={() => setCurrentStep(idx)}
                                            className={`h-2 rounded-full transition-all cursor-pointer ${idx === currentStep ? 'w-7 bg-[#257393]' : 'w-2 bg-gray-200 hover:bg-gray-300'}`}
                                            title={`Pergi ke langkah ${idx + 1}`}
                                        />
                                    ))}
                                </div>

                                {/* Footer Action Buttons */}
                                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100 mt-auto">
                                    <button
                                        type="button"
                                        onClick={handleSkip}
                                        className="text-[11px] sm:text-xs font-bold text-gray-400 hover:text-gray-600 px-2 py-1.5 transition-colors cursor-pointer"
                                    >
                                        Lewati Tur
                                    </button>

                                    <div className="flex items-center gap-2">
                                        {currentStep > 0 && (
                                            <button
                                                type="button"
                                                onClick={handlePrevStep}
                                                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] sm:text-xs font-bold rounded-full transition-all cursor-pointer"
                                            >
                                                ‹ Kembali
                                            </button>
                                        )}

                                        <motion.button
                                            whileHover={{ scale: 1.04 }}
                                            whileTap={{ scale: 0.96 }}
                                            type="button"
                                            onClick={handleNextStep}
                                            className="px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-[#5BBAD1] to-[#257393] hover:from-[#4caac4] hover:to-[#1b5368] text-white text-[11px] sm:text-xs font-extrabold rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                                        >
                                            <span>{currentStep === tourSteps.length - 1 ? 'Selesai & Jelajah 🎉' : 'Lanjut ➔'}</span>
                                        </motion.button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ======================================================== */}
            {/* 2. SIDE-DOCKED COLLAPSIBLE "BUKU PANDUAN" TAB WIDGET     */}
            {/* ======================================================== */}
            {(() => {
                const isExpanded = isTabHovered || isLockedOpen;
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="fixed right-0 bottom-6 sm:bottom-8 z-40 select-none flex items-center"
                    >
                        <div 
                            className="flex items-center group transition-transform duration-300 ease-out"
                            style={{ transform: isExpanded ? 'translateX(0)' : 'translateX(calc(100% - 48px))' }}
                            onMouseEnter={() => setIsTabHovered(true)}
                            onMouseLeave={() => setIsTabHovered(false)}
                        >
                            {/* Collapsed Handle Arrow Button */}
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsLockedOpen(prev => !prev);
                                }}
                                className={`h-11 px-2.5 bg-[#1b5368] hover:bg-[#257393] text-white rounded-l-2xl border-l-2 border-t-2 border-b-2 border-white/80 flex items-center justify-center text-xs font-bold shadow-xl cursor-pointer transition-all ${isLockedOpen ? 'ring-2 ring-amber-300' : ''}`}
                                title={isLockedOpen ? "Buka Kunci (Kembali ke Auto Hide)" : (isExpanded ? "Kunci Tampilan Widget" : "Tampilkan Buku Panduan")}
                            >
                                <span className="text-sm font-black transition-transform">{isExpanded ? '›' : '‹'}</span>
                            </button>

                            {/* Main Book Pill Button */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => {
                                    setBookPageIndex(0); // Reset to COVER page when opening!
                                    if (onOpenBook) onOpenBook();
                                }}
                                className="bg-gradient-to-r from-[#1b5368] via-[#257393] to-[#398FA7] text-white px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-2xl border-t-2 border-b-2 border-l border-white flex items-center gap-2.5 cursor-pointer hover:brightness-110 transition-all rounded-l-none"
                                title="Buka Buku Panduan MindMetrics"
                            >
                                <span className="text-lg sm:text-xl transition-transform">📖</span>
                                <div className="text-left whitespace-nowrap">
                                    <span className="block text-[9px] sm:text-[10px] font-bold text-cyan-100 uppercase tracking-wider leading-none">Panduan Dasbor</span>
                                    <span className="block text-[11px] sm:text-xs font-extrabold text-white leading-tight">Buku Panduan</span>
                                </div>
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                            </motion.button>
                        </div>
                    </motion.div>
                );
            })()}

            {/* ======================================================== */}
            {/* 3. REALISTIC BOOK COVER & FLIPBOOK MODAL                 */}
            {/* ======================================================== */}
            <AnimatePresence>
                {isBookOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#071626]/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                        onClick={onCloseBook}
                    >
                        <motion.div
                            initial={{ scale: 0.82, rotateY: -30, opacity: 0 }}
                            animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                            exit={{ scale: 0.82, rotateY: 30, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 260, damping: 24 }}
                            className="bg-[#FAF6EE] rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-[0_25px_60px_rgba(0,0,0,0.45)] border-4 border-[#1b5368]/30 relative flex flex-col min-h-[420px] sm:min-h-[460px] my-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button Header */}
                            <div className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 z-40">
                                <button
                                    type="button"
                                    onClick={onCloseBook}
                                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1b5368] hover:bg-[#154557] text-white flex items-center justify-center font-bold text-xs shadow-md transition-all cursor-pointer border border-white/40 hover:scale-110"
                                    title="Tutup Buku Panduan"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* BOOK CONTAINER PAGE CONTENT */}
                            <div className="flex-1 flex flex-col relative">
                                <AnimatePresence mode="wait">
                                    {/* ---------------------------------------------------- */}
                                    {/* CASE A: PAGE 0 = BOOK COVER (COVER BUKU PANDUAN)     */}
                                    {/* ---------------------------------------------------- */}
                                    {isCover ? (
                                        <motion.div
                                            key="book-cover"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.4 }}
                                            className="flex-1 bg-gradient-to-br from-[#154557] via-[#257393] to-[#1b5368] p-5 sm:p-10 text-white flex flex-col justify-between items-center text-center relative overflow-hidden rounded-2xl border-4 border-amber-400/40 shadow-inner min-h-[400px]"
                                        >
                                            {/* Golden Embossed Corner Borders */}
                                            <div className="absolute top-3 left-3 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-l-2 border-amber-300/60 rounded-tl-lg" />
                                            <div className="absolute top-3 right-12 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-r-2 border-amber-300/60 rounded-tr-lg" />
                                            <div className="absolute bottom-3 left-3 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-l-2 border-amber-300/60 rounded-bl-lg" />
                                            <div className="absolute bottom-3 right-3 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-r-2 border-amber-300/60 rounded-br-lg" />

                                            {/* Book Bookmark Ribbon */}
                                            <div className="absolute top-0 right-10 w-7 sm:w-8 h-16 sm:h-20 bg-gradient-to-b from-amber-400 to-amber-600 shadow-md flex items-end justify-center pb-1.5 sm:pb-2 rounded-b-md">
                                                <span className="text-amber-950 font-black text-[10px] sm:text-xs">🔖</span>
                                            </div>

                                            {/* Top Crest */}
                                            <div className="pt-2">
                                                <span className="text-[9px] sm:text-[10px] font-extrabold text-amber-200 tracking-widest uppercase bg-amber-400/20 px-2.5 py-0.5 sm:py-1 rounded-full border border-amber-300/40">
                                                    MindMetrics Official Guidebook
                                                </span>
                                            </div>

                                            {/* Mascot 3D Cover Character */}
                                            <div className="my-3 sm:my-5 relative">
                                                <motion.div 
                                                    animate={{ y: [0, -6, 0] }}
                                                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                                    className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-md border-2 border-amber-300/40 p-1.5 sm:p-2 shadow-2xl flex items-center justify-center overflow-hidden"
                                                >
                                                    <img 
                                                        src="/Assets/mascot_metricbot.jpg" 
                                                        alt="MetricBot Mascot Cover" 
                                                        className="w-full h-full object-contain rounded-xl sm:rounded-2xl" 
                                                    />
                                                </motion.div>
                                            </div>

                                            {/* Title & Subtitle */}
                                            <div className="space-y-1.5 max-w-sm px-2">
                                                <h2 className="font-black text-amber-200 text-lg sm:text-2xl tracking-wide uppercase font-serif drop-shadow-md leading-tight">
                                                    BUKU PANDUAN DASBOR
                                                </h2>
                                                <p className="text-[11px] sm:text-xs text-cyan-100 font-semibold leading-relaxed">
                                                    Panduan Interaktif Pengenalan Fitur, Asesmen DISC, & Laporan Hasil Peserta
                                                </p>
                                            </div>

                                            {/* Open Book Button */}
                                            <div className="pt-4 sm:pt-6 w-full max-w-xs">
                                                <motion.button
                                                    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(251, 191, 36, 0.4)" }}
                                                    whileTap={{ scale: 0.95 }}
                                                    type="button"
                                                    onClick={() => setBookPageIndex(1)}
                                                    className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-amber-950 text-[11px] sm:text-xs font-black rounded-full shadow-xl hover:brightness-105 transition-all cursor-pointer flex items-center justify-center gap-1.5 uppercase tracking-wider border border-amber-200"
                                                >
                                                    <span>📖 Buka & Baca Buku Panduan</span>
                                                    <span>➔</span>
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        /* ---------------------------------------------------- */
                                        /* CASE B: PAGES 1 TO 4 = OPEN BOOK SPREAD              */
                                        /* ---------------------------------------------------- */
                                        <motion.div
                                            key={`book-page-${bookPageIndex}`}
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ duration: 0.35, ease: "easeOut" }}
                                            className="flex-1 p-4 sm:p-8 flex flex-col justify-between relative bg-[#FFFDF9] rounded-2xl shadow-inner border-l-4 sm:border-l-8 border-[#1b5368]/20"
                                        >
                                            {/* Book Spine Center Texture Line */}
                                            <div className="absolute top-0 bottom-0 left-0 w-2 sm:w-3 bg-gradient-to-r from-black/15 to-transparent pointer-events-none" />

                                            <div className="space-y-3 sm:space-y-4">
                                                {/* Page Top Chapter Ribbon & Page Index */}
                                                <div className="flex flex-wrap items-center justify-between border-b-2 border-amber-900/15 pb-2 sm:pb-3 pr-10 sm:pr-12 gap-1">
                                                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#1b5368] font-serif uppercase tracking-wider flex items-center gap-1">
                                                        <span>📜</span>
                                                        <span className="truncate max-w-[180px] sm:max-w-none">{activeBookPageData.chapter}</span>
                                                    </span>
                                                    <span className="text-[10px] sm:text-xs font-extrabold text-amber-900/70 font-serif shrink-0">
                                                        Halaman {bookPageIndex} dari {tourSteps.length}
                                                    </span>
                                                </div>

                                                {/* Character Illustration Card */}
                                                <div className={`p-3 sm:p-4 rounded-2xl bg-gradient-to-br ${activeBookPageData.bgGradient} border border-amber-900/15 flex items-center gap-3 sm:gap-4 shadow-sm`}>
                                                    <div className="w-14 h-14 sm:w-24 sm:h-24 rounded-2xl bg-white shadow-md border-2 border-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                                                        <img 
                                                            src={activeBookPageData.characterImg} 
                                                            alt={activeBookPageData.mascotName} 
                                                            className="w-full h-full object-contain filter drop-shadow-sm" 
                                                        />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <span className="text-[9px] sm:text-[10px] font-extrabold text-[#1b5368] uppercase tracking-wider block mb-0.5 truncate">
                                                            {activeBookPageData.mascotName}
                                                        </span>
                                                        <h4 className="font-extrabold text-gray-900 text-sm sm:text-lg leading-snug">
                                                            {activeBookPageData.title}
                                                        </h4>
                                                        <p className="text-[11px] sm:text-xs text-gray-600 font-semibold mt-0.5">
                                                            {activeBookPageData.subtitle}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Page Body Text */}
                                                <p className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed font-serif pt-0.5 sm:pt-1">
                                                    {activeBookPageData.description}
                                                </p>

                                                <div className="p-2.5 sm:p-3 bg-amber-50/90 rounded-xl border border-amber-200 text-[11px] sm:text-xs font-semibold text-amber-900 flex items-start gap-2 shadow-2xs">
                                                    <span>{activeBookPageData.tip}</span>
                                                </div>
                                            </div>

                                            {/* Book Footer Page Navigation */}
                                            <div className="pt-4 sm:pt-6 border-t-2 border-amber-900/15 flex items-center justify-between gap-2 sm:gap-4 mt-auto">
                                                <button
                                                    type="button"
                                                    onClick={() => setBookPageIndex(prev => prev - 1)}
                                                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold bg-white hover:bg-amber-100 text-amber-950 shadow-sm border border-amber-200 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                                                >
                                                    <span>‹</span>
                                                    <span className="hidden sm:inline">{bookPageIndex === 1 ? 'Cover Buku' : 'Halaman Sebelumnya'}</span>
                                                    <span className="sm:hidden">{bookPageIndex === 1 ? 'Cover' : 'Sblm'}</span>
                                                </button>

                                                {/* Page Number Dots */}
                                                <div className="flex items-center gap-1 sm:gap-1.5">
                                                    {[0, 1, 2, 3, 4].map((idx) => (
                                                        <button
                                                            key={idx}
                                                            onClick={() => setBookPageIndex(idx)}
                                                            className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${idx === bookPageIndex ? 'w-4 sm:w-6 bg-[#1b5368]' : 'w-1.5 sm:w-2 bg-amber-900/20 hover:bg-amber-900/40'}`}
                                                            title={idx === 0 ? 'Cover Buku' : `Halaman ${idx}`}
                                                        />
                                                    ))}
                                                </div>

                                                {bookPageIndex < tourSteps.length ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => setBookPageIndex(prev => prev + 1)}
                                                        className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold bg-[#1b5368] hover:bg-[#257393] text-white shadow-md transition-all cursor-pointer flex items-center gap-1 shrink-0"
                                                    >
                                                        <span className="hidden sm:inline">Halaman Selanjutnya</span>
                                                        <span className="sm:hidden">Lanjut</span>
                                                        <span>›</span>
                                                    </button>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => setBookPageIndex(0)}
                                                        className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold bg-amber-500 hover:bg-amber-600 text-amber-950 shadow-md transition-all cursor-pointer flex items-center gap-1 shrink-0"
                                                    >
                                                        <span>Cover 📘</span>
                                                    </button>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
