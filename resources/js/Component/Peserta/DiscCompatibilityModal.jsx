import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const profiles = [
    { code: 'D', name: 'THE DRIVER (Dominance)', color: '#ef4444' },
    { code: 'I', name: 'THE INSPIRER (Influence)', color: '#f59e0b' },
    { code: 'S', name: 'THE SUPPORTER (Steadiness)', color: '#10b981' },
    { code: 'C', name: 'THE ANALYST (Conscientiousness)', color: '#3b82f6' },
    { code: 'DI', name: 'THE ACHIEVER (Dominance + Influence)', color: '#e11d48' },
    { code: 'DC', name: 'THE STRATEGIST (Dominance + Conscientiousness)', color: '#9333ea' },
    { code: 'ID', name: 'THE PROMOTER (Influence + Dominance)', color: '#ea580c' },
    { code: 'IS', name: 'THE COUNSELOR (Influence + Steadiness)', color: '#d97706' },
    { code: 'SI', name: 'THE HELPER (Steadiness + Influence)', color: '#059669' },
    { code: 'SC', name: 'THE COORDINATOR (Steadiness + Conscientiousness)', color: '#0d9488' },
    { code: 'CD', name: 'THE PERFECTIONIST (Conscientiousness + Dominance)', color: '#2563eb' },
    { code: 'CS', name: 'THE QUALITY-CHECKER (Conscientiousness + Steadiness)', color: '#4f46e5' },
];

const compatibilityMatrix = {
    'D': {
        'D': { score: 75, synergy: 'Tinggi', tips: 'Keduanya berfokus pada target. Hindari perebutan kendali dengan membagi area tanggung jawab secara jelas.' },
        'I': { score: 92, synergy: 'Sangat Tinggi', tips: 'Kombinasi energi tinggi! D mengarahkan eksekusi, sementara I menggerakkan motivasi dan komunikasi tim.' },
        'S': { score: 80, synergy: 'Seimbang', tips: 'D memimpin arah, S menjaga keharmonisan. D perlu lebih sabar dan S perlu lebih terbuka menyampaikan kendala.' },
        'C': { score: 85, synergy: 'Strategis', tips: 'Perpaduan hebat antara kecepatan eksekusi D dan ketelitian analitis C. Diskusi berbasis data sangat efektif.' },
    },
    'I': {
        'D': { score: 92, synergy: 'Sangat Tinggi', tips: 'Energi luar biasa! I mempopulerkan ide, D merealisasikannya dengan cepat dan tegas.' },
        'I': { score: 88, synergy: 'Kreatif', tips: 'Sangat seru dan penuh ide segar! Pastikan ada sistem pencatatan agar ide tidak hanya berhenti di diskusi.' },
        'S': { score: 95, synergy: 'Sangat Harmonis', tips: 'Pasangan atau rekan kerja ideal! I membawa kegembiraan dan S memberikan kesetiaan serta dukungan penuh.' },
        'C': { score: 72, synergy: 'Pelengkap', tips: 'I fokus pada gambaran besar sosial, C fokus pada detail. Saling menghargai gaya komunikasi masing-masing.' },
    },
    'S': {
        'D': { score: 80, synergy: 'Seimbang', tips: 'S memberikan kestabilan dan dukungan eksekusi, D memberikan arah yang tegas.' },
        'I': { score: 95, synergy: 'Sangat Harmonis', tips: 'Koneksi emosional sangat kuat dan hangat. S mendengarkan dengan tulus, I membawa keceriaan.' },
        'S': { score: 90, synergy: 'Sangat Stabil', tips: 'Hubungan yang tenang, damai, dan minim konflik. Beranikan diri untuk mencoba hal baru bersama.' },
        'C': { score: 93, synergy: 'Sangat Tinggi', tips: 'Keduanya tenang, terstruktur, dan sangat menghargai kualitas serta prosedur yang rapi.' },
    },
    'C': {
        'D': { score: 85, synergy: 'Strategis', tips: 'Pasangan profesional hebat! C menyediakan analisis fakta mendalam, D mengambil tindakan tepat.' },
        'I': { score: 72, synergy: 'Pelengkap', tips: 'C menjaga akurasi dan standar tinggi, I mencairkan suasana dengan fleksibilitas.' },
        'S': { score: 93, synergy: 'Sangat Tinggi', tips: 'Kolaborasi yang sangat teratur dan damai. Lingkungan kerja yang tenang membuat keduanya bekerja optimal.' },
        'C': { score: 89, synergy: 'Perfeksionis', tips: 'Keduanya teliti dan sistematis. Pastikan tidak terlalu lama berada dalam tahap analisis (analysis paralysis).' },
    }
};

export default function DiscCompatibilityModal({ isOpen, onClose, userProfile = 'D' }) {
    const userCode = userProfile ? userProfile.substring(0, 1).toUpperCase() : 'D';
    const [selectedTargetCode, setSelectedTargetCode] = useState('I');
    const targetPrimaryCode = selectedTargetCode.substring(0, 1).toUpperCase();

    const matrixData = compatibilityMatrix[userCode]?.[targetPrimaryCode] || {
        score: 85,
        synergy: 'Sangat Baik',
        tips: 'Kombinasi karakter ini dapat saling melengkapi dengan baik melalui komunikasi yang terbuka dan saling menghargai gaya kerja masing-masing.'
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#071626]/75 backdrop-blur-md z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.88, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.88, y: 20, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 25 }}
                    className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-100 relative flex flex-col my-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#257393] via-[#398FA7] to-[#5BBAD1] px-6 py-4 flex items-center justify-between text-white rounded-t-3xl shadow-sm">
                        <div className="flex items-center gap-2.5">
                            <span className="text-xl">💡</span>
                            <div>
                                <h3 className="font-extrabold text-sm sm:text-base tracking-wide">Cek Kompatibilitas Kepribadian</h3>
                                <p className="text-[11px] text-cyan-100 font-medium">Analisis sinergi tim, kolega, atau pasangan bertipe DISC</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center font-bold text-xs transition-all cursor-pointer backdrop-blur-sm"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="p-6 flex flex-col gap-5">
                        {/* Selector Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                            {/* User Side */}
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block mb-1">Tipe Kamu</span>
                                <div className="flex items-center gap-2">
                                    <span className="px-2.5 py-1 bg-[#398FA7] text-white text-xs font-black rounded-lg">
                                        {userProfile}
                                    </span>
                                    <span className="text-xs font-extrabold text-gray-800 truncate">
                                        {profiles.find(p => p.code === userProfile)?.name || userProfile}
                                    </span>
                                </div>
                            </div>

                            {/* Target Side */}
                            <div className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-100">
                                <label className="text-[10px] font-extrabold text-[#257393] uppercase tracking-wider block mb-1" htmlFor="partner-disc-select">
                                    Pilih Tipe Pasangan / Rekan Tim:
                                </label>
                                <select
                                    id="partner-disc-select"
                                    value={selectedTargetCode}
                                    onChange={(e) => setSelectedTargetCode(e.target.value)}
                                    className="w-full bg-white border border-[#398FA7]/30 text-gray-800 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#398FA7] cursor-pointer shadow-2xs"
                                >
                                    {profiles.map(p => (
                                        <option key={p.code} value={p.code}>
                                            {p.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Result Score Card */}
                        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#E8F8FA] via-[#e2f5f8] to-[#d0f1f7] border border-[#398FA7]/30 flex flex-col sm:flex-row items-center gap-5 shadow-xs">
                            {/* Circle Percentage Badge */}
                            <div className="w-20 h-20 rounded-full bg-white border-4 border-[#398FA7] flex flex-col items-center justify-center shrink-0 shadow-md">
                                <span className="text-2xl font-black text-[#257393] leading-none">{matrixData.score}%</span>
                                <span className="text-[9px] font-bold text-gray-500 uppercase mt-0.5">Kompatibel</span>
                            </div>

                            <div className="min-w-0 flex-1 text-center sm:text-left">
                                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/80 border border-[#398FA7]/20 text-[#257393] text-xs font-extrabold mb-1.5 shadow-2xs">
                                    <span>✨ Sinergi: {matrixData.synergy}</span>
                                </div>
                                <h4 className="font-extrabold text-gray-900 text-sm sm:text-base leading-snug">
                                    {userProfile} + {selectedTargetCode}
                                </h4>
                                <p className="text-xs text-gray-600 font-medium leading-relaxed mt-1">
                                    Kombinasi kepribadian ini memiliki potensi kolaborasi yang hebat dengan komunikasi yang saling menyesuaikan.
                                </p>
                            </div>
                        </div>

                        {/* Tips Card */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                            <h5 className="text-xs font-extrabold text-gray-800 flex items-center gap-2 mb-2">
                                <span>🤝</span> Tips Kolaborasi & Komunikasi Berhasil:
                            </h5>
                            <p className="text-xs text-slate-600 font-medium leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-2xs">
                                {matrixData.tips}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
