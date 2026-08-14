import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DiscOverviewSection() {
    const [hoveredSegment, setHoveredSegment] = useState(null);

    const traitsInfo = {
        D: { title: 'Dominance (D)', desc: 'Tegas, to the point, & berorientasi pada pencapaian hasil.', color: '#c83737' },
        I: { title: 'Influence (I)', desc: 'Antusias, komunikatif, persuasif, & ramah.', color: '#ebd05b' },
        S: { title: 'Steadiness (S)', desc: 'Sabar, setia, pendengar yang baik, & konsisten.', color: '#5da864' },
        C: { title: 'Conscientiousness (C)', desc: 'Analitis, teliti, sistematis, & akurat.', color: '#377ac8' },
    };

    return (
        <section id="disc" className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Left Side: Interactive Pie Chart Graphic */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.6, rotate: -120 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.9, type: "spring", bounce: 0.35 }}
                    className="lg:col-span-5 flex flex-col items-center justify-center"
                >
                    <motion.div 
                        whileHover={{ scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="relative w-36 h-36 md:w-44 md:h-44 drop-shadow-md group"
                    >
                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                            {/* Red Segment (Dominance D) ~45% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#c83737"
                                strokeWidth={hoveredSegment === 'D' ? "54" : "50"}
                                strokeDasharray="70.7 157.1"
                                strokeDashoffset="0"
                                className="cursor-pointer transition-all duration-300 hover:opacity-90"
                                onMouseEnter={() => setHoveredSegment('D')}
                                onMouseLeave={() => setHoveredSegment(null)}
                            />
                            {/* Green Segment (Steadiness S) ~25% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#5da864"
                                strokeWidth={hoveredSegment === 'S' ? "54" : "50"}
                                strokeDasharray="39.3 157.1"
                                strokeDashoffset="-70.7"
                                className="cursor-pointer transition-all duration-300 hover:opacity-90"
                                onMouseEnter={() => setHoveredSegment('S')}
                                onMouseLeave={() => setHoveredSegment(null)}
                            />
                            {/* Yellow Segment (Influence I) ~18% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#ebd05b"
                                strokeWidth={hoveredSegment === 'I' ? "54" : "50"}
                                strokeDasharray="28.3 157.1"
                                strokeDashoffset="-110"
                                className="cursor-pointer transition-all duration-300 hover:opacity-90"
                                onMouseEnter={() => setHoveredSegment('I')}
                                onMouseLeave={() => setHoveredSegment(null)}
                            />
                            {/* Blue Segment (Conscientiousness C) ~12% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#377ac8"
                                strokeWidth={hoveredSegment === 'C' ? "54" : "50"}
                                strokeDasharray="18.8 157.1"
                                strokeDashoffset="-138.3"
                                className="cursor-pointer transition-all duration-300 hover:opacity-90"
                                onMouseEnter={() => setHoveredSegment('C')}
                                onMouseLeave={() => setHoveredSegment(null)}
                            />
                        </svg>

                        {/* Interactive Center Badge */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <motion.div 
                                animate={{ 
                                    scale: hoveredSegment ? 1.15 : 1,
                                    rotate: hoveredSegment === 'D' ? 5 : hoveredSegment === 'I' ? -5 : hoveredSegment === 'S' ? 5 : hoveredSegment === 'C' ? -5 : 0
                                }}
                                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                                className="bg-white/95 backdrop-blur-xs rounded-full w-12 h-12 md:w-14 md:h-14 flex flex-col items-center justify-center shadow-md border border-white/80"
                            >
                                <span 
                                    className="font-extrabold text-[11px] md:text-xs transition-colors duration-200"
                                    style={{ color: hoveredSegment ? traitsInfo[hoveredSegment].color : '#0d283e' }}
                                >
                                    {hoveredSegment ? hoveredSegment : 'DISC'}
                                </span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Chart Legend */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-wrap items-center justify-center gap-2.5 mt-3 text-[10px] md:text-xs font-semibold text-[#0d283e]"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            onMouseEnter={() => setHoveredSegment('D')}
                            onMouseLeave={() => setHoveredSegment(null)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all cursor-pointer ${hoveredSegment === 'D' ? 'bg-[#c83737]/15 text-[#c83737] shadow-xs' : 'hover:bg-black/5'}`}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#c83737]"></span>
                            <span>Dominance (D)</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            onMouseEnter={() => setHoveredSegment('I')}
                            onMouseLeave={() => setHoveredSegment(null)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all cursor-pointer ${hoveredSegment === 'I' ? 'bg-[#ebd05b]/25 text-[#8f7514] shadow-xs' : 'hover:bg-black/5'}`}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ebd05b]"></span>
                            <span>Influence (I)</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            onMouseEnter={() => setHoveredSegment('S')}
                            onMouseLeave={() => setHoveredSegment(null)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all cursor-pointer ${hoveredSegment === 'S' ? 'bg-[#5da864]/15 text-[#34783a] shadow-xs' : 'hover:bg-black/5'}`}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#5da864]"></span>
                            <span>Steadiness (S)</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            onMouseEnter={() => setHoveredSegment('C')}
                            onMouseLeave={() => setHoveredSegment(null)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all cursor-pointer ${hoveredSegment === 'C' ? 'bg-[#377ac8]/15 text-[#377ac8] shadow-xs' : 'hover:bg-black/5'}`}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#377ac8]"></span>
                            <span>Conscientiousness (C)</span>
                        </motion.button>
                    </motion.div>

                    {/* Dynamic Hover Tooltip Info */}
                    {hoveredSegment && (
                        <motion.div 
                            initial={{ opacity: 0, y: 12, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                            className="mt-2 text-center text-xs px-3.5 py-1.5 bg-white/90 backdrop-blur-md rounded-xl border border-white/90 shadow-md"
                        >
                            <span className="font-bold" style={{ color: traitsInfo[hoveredSegment].color }}>
                                {traitsInfo[hoveredSegment].title}:
                            </span>{' '}
                            <span className="text-[#143c5a] font-medium">{traitsInfo[hoveredSegment].desc}</span>
                        </motion.div>
                    )}
                </motion.div>

                {/* Right Side: Text & Explanation */}
                <motion.div 
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="lg:col-span-7 space-y-3 text-[#0d283e]"
                >
                    <h2 className="text-xl md:text-2xl lg:text-[26px] font-black leading-snug tracking-tight text-[#0d283e]">
                        Kenali Dirimu Lebih <br className="hidden sm:inline" />
                        Dalam dengan DISC
                    </h2>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-xs md:text-sm leading-relaxed text-[#143c5a]/90 font-medium"
                    >
                        DISC adalah metode asesmen kepribadian yang memetakan gaya perilaku dan cara seseorang berinteraksi dengan lingkungannya ke dalam empat tipe utama: <strong>Dominance (D)</strong>, <strong>Influence (I)</strong>, <strong>Steadiness (S)</strong>, dan <strong>Conscientiousness (C)</strong>.
                    </motion.p>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-xs md:text-sm leading-relaxed text-[#143c5a]/90 font-medium"
                    >
                        Melalui MindMetrics, kamu dapat mengikuti asesmen DISC secara interaktif dan mendapatkan hasil yang lebih mudah dipahami. Dengan dukungan AI dan Machine Learning, sistem menganalisis pola jawaban untuk menghasilkan profil kepribadian, insight personal, dan laporan visual secara otomatis.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
