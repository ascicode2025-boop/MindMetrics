import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SCENARIOS = [
    {
        id: 1,
        title: 'Skenario 1: Manajemen Perubahan Deadline Mendadak',
        question: 'Project Manager mendadak mengumumkan bahwa deadline presentasi Klien dimajukan besok pagi (H-1). Apa tindakan atau respon pertama kamu?',
        options: [
            {
                trait: 'D',
                label: 'Direct Action (Tindakan Langsung)',
                desc: 'Segera ambil alih pembagian tugas, tentukan prioritas utama, dan instruksikan tim untuk fokus menyelesaikan item paling krusial.',
                badge: 'Direct Action',
                color: 'from-blue-600 to-cyan-600',
                border: 'border-cyan-400'
            },
            {
                trait: 'I',
                label: 'Team Motivation (Penyemangat Tim)',
                desc: 'Kumpulkan tim, berikan dorongan antusiasme agar tidak panik, dan ajak diskusi singkat agar suasana tetap positif & bersemangat.',
                badge: 'Team Motivation',
                color: 'from-amber-500 to-orange-500',
                border: 'border-amber-400'
            },
            {
                trait: 'S',
                label: 'Calm Support (Dukungan Tenang)',
                desc: 'Dengarkan kekhawatiran rekan tim, tawarkan bantuan pada porsi pekerjaan yang paling berat, dan jaga ketenangan suasana kerja.',
                badge: 'Calm Support',
                color: 'from-emerald-500 to-teal-600',
                border: 'border-emerald-400'
            },
            {
                trait: 'C',
                label: 'Process Analysis (Analisis Proses)',
                desc: 'Tinjau ulang berkas data, periksa kembali daftar kebutuhan presentasi, dan pastikan tidak ada kesalahan teknis yang terlewat.',
                badge: 'Process Analysis',
                color: 'from-purple-600 to-indigo-600',
                border: 'border-purple-400'
            }
        ]
    },
    {
        id: 2,
        title: 'Skenario 2: Menyampaikan Umpan Balik & Kritik Kinerja',
        question: 'Rekan satu timmu secara tidak sengaja membuat kesalahan data pada laporan penting. Bagaimana caramu menyampaikan teguran?',
        options: [
            {
                trait: 'D',
                label: 'Tegas & Langsung ke Poin Utama',
                desc: 'Katakan secara jujur dan tegas letak kesalahannya, lalu minta perbaikan data dilakukan saat itu juga.',
                badge: 'Direct & Clear',
                color: 'from-blue-600 to-cyan-600',
                border: 'border-cyan-400'
            },
            {
                trait: 'I',
                label: 'Penyampaian Ramah & Empati',
                desc: 'Ajak bicara santai di luar ruang kerja, apresiasi usahanya dulu, lalu sampaikan saran perbaikan dengan cara yang bersahabat.',
                badge: 'Friendly & Empathetic',
                color: 'from-amber-500 to-orange-500',
                border: 'border-amber-400'
            },
            {
                trait: 'S',
                label: 'Diskusi Empati & Pendampingan',
                desc: 'Bicara secara pribadi empat mata, tanyakan apakah ada kendala yang dialami, dan tawarkan bantuan bersama untuk memperbaikinya.',
                badge: 'Supportive Mentoring',
                color: 'from-emerald-500 to-teal-600',
                border: 'border-emerald-400'
            },
            {
                trait: 'C',
                label: 'Berdasarkan Bukti & Fakta Spesifik',
                desc: 'Tunjukkan lembar data perbandingan yang benar dan salah, serta berikan panduan standar operasional perbaikan yang baku.',
                badge: 'Fact-Based Review',
                color: 'from-purple-600 to-indigo-600',
                border: 'border-purple-400'
            }
        ]
    },
    {
        id: 3,
        title: 'Skenario 3: Resolusi Konflik Pendapat dalam Rapat',
        question: 'Terjadi perdebatan hangat dan sengit antara dua rekan kerja dalam menentukan arah strategi proyek. Apa peranmu?',
        options: [
            {
                trait: 'D',
                label: 'Pengambil Keputusan Cepat',
                desc: 'Hentikan perdebatan yang berlarut-larut, bandingkan keuntungan kedua opsi, dan putuskan langkah yang paling efisien.',
                badge: 'Decision Maker',
                color: 'from-blue-600 to-cyan-600',
                border: 'border-cyan-400'
            },
            {
                trait: 'I',
                label: 'Fasilitator & Penengah Suasana',
                desc: 'Cairkan suasana dengan humor ringan atau perspektif positif, lalu ajak kedua belah pihak menemukan titik temu kompromi.',
                badge: 'Harmony Builder',
                color: 'from-amber-500 to-orange-500',
                border: 'border-amber-400'
            },
            {
                trait: 'S',
                label: 'Pendengar Setia & Mediator',
                desc: 'Dengarkan kedua sudut pandang secara adil tanpa memihak, pastikan semua orang merasa dihargai pendapatnya.',
                badge: 'Peace Mediator',
                color: 'from-emerald-500 to-teal-600',
                border: 'border-emerald-400'
            },
            {
                trait: 'C',
                label: 'Evaluator Logis Berdasar Data',
                desc: 'Minta kedua pihak menyajikan data pendukung dan analisis rasional, lalu tentukan keputusan berdasarkan opsi objektif terbaik.',
                badge: 'Data Evaluator',
                color: 'from-purple-600 to-indigo-600',
                border: 'border-purple-400'
            }
        ]
    },
    {
        id: 4,
        title: 'Skenario 4: Menghadapi Tugas Baru yang Belum Pernah Dilakukan',
        question: 'Atasan memberimu tanggung jawab memimpin inisiatif proyek baru yang belum ada panduannya. Apa langkah pertamamu?',
        options: [
            {
                trait: 'D',
                label: 'Eksekusi Cepat & Eksperimen Mandiri',
                desc: 'Langsung mulai buat rencana kerja awal, berani ambil risiko terukur, dan uji coba strategi tanpa membuang waktu.',
                badge: 'Bold Action',
                color: 'from-blue-600 to-cyan-600',
                border: 'border-cyan-400'
            },
            {
                trait: 'I',
                label: 'Brainstorming Ide Bersama Tim',
                desc: 'Ajak tim berkumpul untuk sesi curah pendapat yang kreatif, seru, dan penuh ide-ide terobosan out-of-the-box.',
                badge: 'Creative Brainstorming',
                color: 'from-amber-500 to-orange-500',
                border: 'border-amber-400'
            },
            {
                trait: 'S',
                label: 'Konsultasi & Penyesuaian Bertahap',
                desc: 'Konsultasikan dulu dengan tim atau mentor berpengalaman, buat langkah kerja konsisten, dan pastikan anggota tim siap.',
                badge: 'Steady Planning',
                color: 'from-emerald-500 to-teal-600',
                border: 'border-emerald-400'
            },
            {
                trait: 'C',
                label: 'Riset Mendalam & Pemetaan Struktur',
                desc: 'Lakukan riset referensi komprehensif, pelajari contoh kasus serupa, dan susun dokumen kerangka kerja terstruktur.',
                badge: 'Structured Research',
                color: 'from-purple-600 to-indigo-600',
                border: 'border-purple-400'
            }
        ]
    }
];

export default function WorkplaceSimulatorModal({ isOpen, onClose, userProfile = ['D', 'I'] }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [userAnswers, setUserAnswers] = useState({});
    const [isFinished, setIsFinished] = useState(false);

    if (!isOpen) return null;

    const scenario = SCENARIOS[currentStep];
    const progressPercent = ((currentStep + 1) / SCENARIOS.length) * 100;

    const handleSelectOption = (trait) => {
        const updated = { ...userAnswers, [scenario.id]: trait };
        setUserAnswers(updated);

        if (currentStep < SCENARIOS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setUserAnswers({});
        setIsFinished(false);
    };

    // Calculate Synergy Score
    const calculateResults = () => {
        const counts = { D: 0, I: 0, S: 0, C: 0 };
        Object.values(userAnswers).forEach(t => {
            if (counts[t] !== undefined) counts[t]++;
        });

        // Check alignment with user official DISC profile
        let alignedCount = 0;
        Object.values(userAnswers).forEach(t => {
            if (userProfile.includes(t)) alignedCount++;
        });

        const synergyScore = Math.min(100, Math.round((alignedCount / SCENARIOS.length) * 100) + 15);

        // Dominant chosen trait in simulator
        const sortedTraits = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const dominantSimTrait = sortedTraits[0]?.[0] || 'D';

        const traitNames = {
            D: 'Direct Leader (Tipe Pelaksana & Pemimpin Tegas)',
            I: 'Inspiring Communicator (Tipe Penyemangat & Influencer)',
            S: 'Supportive Partner (Tipe Pendengar & Penyeimbang Tim)',
            C: 'Analytical Strategist (Tipe Analis & Pengendali Kualitas)'
        };

        const traitTips = {
            D: 'Naluri kerjamu berfokus pada hasil cepat dan efisiensi tinggi. Sangat unggul saat memimpin proyek bertekanan tinggi.',
            I: 'Naluri kerjamu berfokus pada antusiasme dan komunikasi persuasif. Sangat baik dalam membangun hubungan tim yang solid.',
            S: 'Naluri kerjamu berfokus pada kestabilan dan empati. Merupakan pilar utama yang menjaga harmoni dan loyalitas tim.',
            C: 'Naluri kerjamu berfokus pada kepatuhan data dan akurasi. Menjamin kualitas akhir pekerjaan selalu sesuai standar terbaik.'
        };

        return {
            synergyScore,
            counts,
            dominantTitle: traitNames[dominantSimTrait],
            dominantTip: traitTips[dominantSimTrait],
            dominantSimTrait
        };
    };

    const results = isFinished ? calculateResults() : null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-white my-auto"
                >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-900/90 shrink-0">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">🎮</span>
                            <div>
                                <h2 className="text-base sm:text-lg font-black bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                                    Workplace Scenario Simulator
                                </h2>
                                <p className="text-[11px] sm:text-xs text-slate-400 font-medium">Simulasi Keputusan Dunia Kerja Real-time</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        >
                            ✕
                        </button>
                    </div>

                    {!isFinished ? (
                        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1 max-h-[calc(90vh-80px)] custom-scrollbar">
                            {/* Step Progress Bar */}
                            <div className="mb-5 sm:mb-6">
                                <div className="flex justify-between items-center text-xs font-bold text-slate-400 mb-2">
                                    <span>Skenario {currentStep + 1} dari {SCENARIOS.length}</span>
                                    <span className="text-cyan-400 font-extrabold">{Math.round(progressPercent)}% Selesai</span>
                                </div>
                                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progressPercent}%` }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </div>
                            </div>

                            {/* Question Card */}
                            <motion.div
                                key={scenario.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="mb-5 sm:mb-6 p-4 sm:p-6 rounded-2xl bg-slate-800/60 border border-slate-700/70"
                            >
                                <span className="inline-block px-3 py-1 text-[10px] font-extrabold tracking-wider uppercase rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2.5">
                                    {scenario.title}
                                </span>
                                <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-100 leading-snug">
                                    {scenario.question}
                                </h3>
                            </motion.div>

                            {/* Option Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pb-2">
                                {scenario.options.map((opt, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ scale: 1.01, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="button"
                                        onClick={() => handleSelectOption(opt.trait)}
                                        className={`p-3.5 sm:p-4 rounded-2xl bg-slate-800/40 hover:bg-slate-800 border ${opt.border} text-left transition-all cursor-pointer flex flex-col justify-between group shadow-sm`}
                                    >
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`px-2.5 py-0.5 text-[10px] font-black rounded-md bg-gradient-to-r ${opt.color} text-white shadow-xs`}>
                                                    {opt.badge}
                                                </span>
                                                <span className="text-xs font-bold text-slate-500 group-hover:text-cyan-400 transition-colors">
                                                    Pilih ➔
                                                </span>
                                            </div>
                                            <h4 className="text-xs sm:text-sm font-extrabold text-slate-200 group-hover:text-white mb-1">
                                                {opt.label}
                                            </h4>
                                            <p className="text-[11px] sm:text-xs text-slate-400 group-hover:text-slate-300 leading-relaxed">
                                                {opt.desc}
                                            </p>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        /* Results Summary Screen */
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-4 sm:p-6 md:p-8 text-center overflow-y-auto flex-1 max-h-[calc(90vh-80px)] custom-scrollbar"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-3xl mb-4 shadow-lg animate-bounce">
                                🏆
                            </div>
                            <h3 className="text-2xl font-black text-white mb-1">
                                Simulasi Selesai!
                            </h3>
                            <p className="text-xs text-slate-400 mb-6">
                                Hasil analisis gaya respon dan keselarasan perilaku kerjamu:
                            </p>

                            {/* Synergy Score Card */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                                        {results.synergyScore}%
                                    </span>
                                    <span className="text-[11px] font-bold text-slate-400 mt-1">Workplace Synergy Score</span>
                                </div>

                                <div className="md:col-span-2 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-left">
                                    <span className="text-[10px] font-extrabold text-cyan-400 tracking-wider uppercase block mb-1">
                                        Naluri Gaya Kerja Dominan
                                    </span>
                                    <h4 className="text-sm font-black text-slate-100 mb-1">
                                        {results.dominantTitle}
                                    </h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        {results.dominantTip}
                                    </p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="py-2.5 px-6 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
                                >
                                    🔄 Ulangi Simulasi
                                </button>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="py-2.5 px-6 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer"
                                >
                                    Selesai & Tutup
                                </button>
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
