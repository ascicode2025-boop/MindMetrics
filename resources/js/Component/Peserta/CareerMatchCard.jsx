import React from 'react';
import { motion } from 'framer-motion';

const careerDatabase = {
    'D': {
        title: 'Pengarah Strategis & Eksekutif',
        leadership: 'Direktif & Result-Oriented',
        environment: 'Dinamis, Otonomi Tinggi, Fokus pada Target',
        careers: ['Chief Executive Officer (CEO)', 'Project Manager', 'Entrepreneur / Founder', 'Operations Director', 'Konsultan Manajemen'],
        icon: '🚀',
    },
    'I': {
        title: 'Komunikator & penggerak Massa',
        leadership: 'Karismatik & Inspiratif',
        environment: 'Kreatif, Kolaboratif, Interaktif & Bebas Ekspresi',
        careers: ['Public Relations (PR)', 'Marketing Director', 'Event Organizer Specialist', 'HR Talent Acquisition', 'Brand Ambassador / Media Creator'],
        icon: '🌟',
    },
    'S': {
        title: 'Pengembang Manusia & Fasilitator',
        leadership: 'Suportif & Melayani (Servant Leadership)',
        environment: 'Harmonis, Terstruktur, Stabil & Saling Mendukung',
        careers: ['Human Resource Specialist', 'Customer Success Manager', 'Konselor / Psikolog', 'Administrator Operasional', 'Pendidik / Trainer'],
        icon: '🤝',
    },
    'C': {
        title: 'Analis Sistem & Kualitas',
        leadership: 'Sistematis & Berbasis Data',
        environment: 'Tenang, Teratur, Berbasis Data & Prosedur Jelas',
        careers: ['Data Analyst / Data Scientist', 'Financial Auditor', 'Quality Assurance (QA) Engineer', 'Software Architect', 'R&D Researcher'],
        icon: '📊',
    },
};

export default function CareerMatchCard({ dominantProfile = 'D' }) {
    const primaryTrait = dominantProfile ? dominantProfile.substring(0, 1).toUpperCase() : 'D';
    const match = careerDatabase[primaryTrait] || careerDatabase['D'];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="col-span-full bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-100/90 hover:shadow-md transition-all relative overflow-hidden"
        >
            {/* Background Glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyan-100/50 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 flex-wrap gap-3 relative">
                <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E8F8FA] to-[#d0f1f7] border border-[#398FA7]/20 text-[#398FA7] flex items-center justify-center font-bold text-xl shadow-xs">
                        🎯
                    </div>
                    <div>
                        <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">Career & Leadership Match Radar</h3>
                        <p className="text-xs text-slate-500 font-medium">Rekomendasi jalur karir dan gaya kepemimpinan ideal berdasarkan profil DISC ({dominantProfile}).</p>
                    </div>
                </div>
                <span className="px-3 py-1 bg-gradient-to-r from-[#4caac4] to-[#257393] text-white text-xs font-extrabold rounded-full shadow-2xs">
                    {match.icon} {match.title}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
                {/* Box 1: Rekomendasi Profesi */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2">💼 Rekomendasi Profesi Ideal</span>
                        <ul className="flex flex-col gap-1.5">
                            {match.careers.map((job, idx) => (
                                <li key={idx} className="text-xs font-bold text-slate-800 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#398FA7]" />
                                    <span>{job}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Box 2: Gaya Kepemimpinan */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-50/50 to-emerald-50/40 border border-cyan-100 flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-extrabold text-[#257393] uppercase tracking-wider block mb-1">👑 Gaya Kepemimpinan Utama</span>
                        <h4 className="text-sm font-black text-slate-900 mb-1.5">{match.leadership}</h4>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            Kamu cenderung memimpin dengan mengedepankan {match.leadership.toLowerCase()} sehingga mampu mendorong tim bekerja secara optimal.
                        </p>
                    </div>
                </div>

                {/* Box 3: Lingkungan Kerja Ideal */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">🏛️ Lingkungan Kerja Terbaik</span>
                        <h4 className="text-sm font-extrabold text-slate-900 mb-1.5">{match.environment}</h4>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            Suasana kerja ini memberikan rasa nyaman dan ruang pertumbuhan maksimal sesuai dengan keunikan kepribadianmu.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
