import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tipsDatabase = {
    'D': [
        'Hari ini, luangkan waktu 5 menit untuk mendengarkan masukan anggota tim secara penuh sebelum mengambil keputusan akhir.',
        'Ketegasan adalah kekuatanmu. Padukan dengan kesabaran ekstra saat melatih rekan kerja yang sedang belajar.',
        'Fokus pada sasaran besar, namun jangan ragu mengapresiasi progres-progres kecil yang telah dicapai tim hari ini.',
    ],
    'I': [
        'Semangat sosialmu luar biasa! Hari ini buat daftar 3 prioritas utama dan selesaikan sebelum membuka obrolan baru.',
        'Energi positifmu menginspirasi banyak orang. Pastikan kamu juga mencatat detail kesepakatan agar tidak ada yang terlewat.',
        'Dengarkan lawan bicaramu sampai tuntas — kamu akan menemukan wawasan berharga yang memperkaya ide-idemu.',
    ],
    'S': [
        'Keharmonisan itu penting, namun menyuarakan pendapat pribadimu secara jujur hari ini akan sangat membantu tim.',
        'Beranikan diri menetapkan batasan waktu kerja yang sehat tanpa merasa bersalah pada orang lain.',
        'Ketenanganmu adalah kekuatan di masa krisis. Percayalah pada kemampuanmu saat menghadapi perubahan mendadak.',
    ],
    'C': [
        'Akurasi kerjamu sangat tinggi! Hari ini coba ambil keputusan kecil berdasarkan data 80% yang sudah ada.',
        'Gunakan standar kualitas tinggi sebagai pemandu, bukan sebagai beban yang menunda penyelesaian tugas.',
        'Berikan pujian tulus pada rekan kerja atas usaha mereka, meskipun hasilnya belum 100% sempurna.',
    ],
};

export default function DailyGrowthWidget({ dominantProfile = 'D' }) {
    const primaryTrait = dominantProfile ? dominantProfile.substring(0, 1).toUpperCase() : 'D';
    const tipsList = tipsDatabase[primaryTrait] || tipsDatabase['D'];
    const [tipIndex, setTipIndex] = useState(0);

    const handleNextTip = () => {
        setTipIndex((prev) => (prev + 1) % tipsList.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-5 rounded-3xl bg-gradient-to-r from-[#1b5871] via-[#257393] to-[#398FA7] text-white shadow-md border border-cyan-400/20 relative overflow-hidden flex flex-col justify-between"
        >
            {/* Soft decorative background circles */}
            <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between gap-3 mb-3 relative z-10">
                <div className="flex items-center gap-2">
                    <span className="text-base bg-white/20 p-1.5 rounded-xl backdrop-blur-sm">✨</span>
                    <div>
                        <span className="text-[10px] font-extrabold text-cyan-200 uppercase tracking-wider block">Daily Growth Tip</span>
                        <h4 className="font-extrabold text-xs sm:text-sm text-white">Tips Pengembangan Diri Hari Ini</h4>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={handleNextTip}
                    className="px-3 py-1 bg-white/15 hover:bg-white/30 text-white text-[11px] font-extrabold rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer flex items-center gap-1 active:scale-95 shadow-2xs"
                    title="Ganti Tips"
                >
                    <span>🔄 Tips Lain</span>
                </button>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={tipIndex}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.25 }}
                        className="text-xs sm:text-sm font-medium leading-relaxed text-cyan-50"
                    >
                        "{tipsList[tipIndex]}"
                    </motion.p>
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
