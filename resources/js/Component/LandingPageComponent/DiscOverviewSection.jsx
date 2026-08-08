import React from 'react';

export default function DiscOverviewSection() {
    return (
        <section id="disc" className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Side: Pie Chart Graphic */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center">
                    <div className="relative w-48 h-48 md:w-64 md:h-64 drop-shadow-md">
                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                            {/* Red Segment (Dominance D) ~45% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#c83737"
                                strokeWidth="50"
                                strokeDasharray="70.7 157.1"
                                strokeDashoffset="0"
                            />
                            {/* Green Segment (Steadiness S) ~25% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#5da864"
                                strokeWidth="50"
                                strokeDasharray="39.3 157.1"
                                strokeDashoffset="-70.7"
                            />
                            {/* Yellow Segment (Influence I) ~18% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#ebd05b"
                                strokeWidth="50"
                                strokeDasharray="28.3 157.1"
                                strokeDashoffset="-110"
                            />
                            {/* Blue Segment (Conscientiousness C) ~12% */}
                            <circle
                                cx="50" cy="50" r="25"
                                fill="transparent"
                                stroke="#377ac8"
                                strokeWidth="50"
                                strokeDasharray="18.8 157.1"
                                strokeDashoffset="-138.3"
                            />
                        </svg>
                    </div>

                    {/* Chart Legend */}
                    <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-[10px] md:text-xs font-semibold text-[#0d283e]">
                        <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#c83737]"></span>
                            <span>Dominance (D)</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ebd05b]"></span>
                            <span>Influence (I)</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#5da864]"></span>
                            <span>Steadiness (S)</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#377ac8]"></span>
                            <span>Conscientiousness (C)</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Text & Explanation */}
                <div className="lg:col-span-7 space-y-4 text-[#0d283e]">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black leading-tight tracking-tight">
                        Kenali Dirimu Lebih <br className="hidden sm:inline" />
                        Dalam dengan DISC
                    </h2>

                    <p className="text-xs md:text-sm leading-relaxed text-[#143c5a]/90 font-medium">
                        DISC adalah metode asesmen kepribadian yang memetakan gaya perilaku dan cara seseorang berinteraksi dengan lingkungannya ke dalam empat tipe utama: <strong>Dominance (D)</strong>, <strong>Influence (I)</strong>, <strong>Steadiness (S)</strong>, dan <strong>Conscientiousness (C)</strong>.
                    </p>

                    <p className="text-xs md:text-sm leading-relaxed text-[#143c5a]/90 font-medium">
                        Melalui MindMetrics, kamu dapat mengikuti asesmen DISC secara interaktif dan mendapatkan hasil yang lebih mudah dipahami. Dengan dukungan AI dan Machine Learning, sistem menganalisis pola jawaban untuk menghasilkan profil kepribadian, insight personal, dan laporan visual secara otomatis.
                    </p>
                </div>
            </div>
        </section>
    );
}
