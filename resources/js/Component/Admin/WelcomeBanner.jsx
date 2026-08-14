import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../../../css/Admin/WelcomeBanner.css';

export default function WelcomeBanner({ name = 'Admin', imageSrc = '/Assets/iconAdminDashboard.png' }) {
    const [charEmotes, setCharEmotes] = useState([]);
    const [speechText, setSpeechText] = useState('Semangat mengelola asesmen hari ini!');

    const quotes = [
        'Semangat mengelola asesmen hari ini!',
        'Data terverifikasi dengan presisi!',
        'MindMetrics siap mendukung performa tim!',
        'Kamu melakukan tugas luar biasa, Admin!',
        'Jumlah peserta tes terus bertambah!',
    ];

    const handleCharacterClick = () => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setSpeechText(randomQuote);

        const emojis = ['✨', '📊', '⭐', '💖', '🚀', '👑'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

        const newEmote = {
            id: Date.now() + Math.random(),
            text: randomEmoji,
            x: Math.random() * 60 - 30,
        };

        setCharEmotes((prev) => [...prev.slice(-5), newEmote]);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="admin-welcome-banner relative overflow-hidden shadow-xl border border-white/20"
        >
            {/* Soft Ambient Background Glow Blobs */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.4, 0.25] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="absolute -top-10 -left-10 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none"
            />

            {/* Left Content Column */}
            <div className="admin-welcome-content z-10 relative flex flex-col gap-2">
                {/* Clean Assistant Speech Bubble Pill with Avatar Integrated Inside */}
                <div className="flex items-center mb-1 max-w-full">
                    <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                        onClick={handleCharacterClick}
                        className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md pl-1.5 pr-3.5 py-1.5 rounded-2xl sm:rounded-full shadow-md border border-white/80 text-[11px] sm:text-xs font-extrabold text-[#206A87] cursor-pointer hover:scale-105 active:scale-95 transition-all select-none group max-w-full"
                        title="Klik untuk kalimat motivasi baru! ✨"
                    >
                        {/* Avatar Badge inside Pill */}
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyan-50 p-0.5 border border-cyan-200 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:rotate-12 transition-transform">
                            <img src="/Assets/mascot_metricbot.jpg" alt="MetricBot" className="w-full h-full object-cover rounded-full" />
                        </div>

                        {/* Full Text visible 100% without any ... truncation */}
                        <span className="whitespace-normal leading-tight font-extrabold text-[#206A87]">{speechText}</span>

                        {/* Sparkle indicator */}
                        <span className="text-[10px] text-amber-400 animate-pulse shrink-0">✨</span>
                    </motion.div>
                </div>

                <motion.h1
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="admin-welcome-title flex items-center gap-2 flex-wrap"
                >
                    <span>Jumpa Lagi, {name}!</span>
                    <motion.span
                        animate={{ rotate: [0, 20, -10, 20, 0] }}
                        transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
                        className="inline-block cursor-default"
                    >
                        👋
                    </motion.span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="admin-welcome-subtitle"
                >
                    Pantau perkembangan asesmen peserta dan analisis statistik kepribadian secara real-time.
                </motion.p>
            </div>

            {/* Right Character Illustration */}
            <div className="admin-welcome-illustration z-20 flex items-end justify-end pointer-events-auto select-none">
                {/* Floating Emote Burst Notifications */}
                <AnimatePresence>
                    {charEmotes.map((emote) => (
                        <motion.span
                            key={emote.id}
                            initial={{ opacity: 1, y: 0, scale: 0.6 }}
                            animate={{
                                opacity: 0,
                                y: -75,
                                x: emote.x,
                                scale: 1.6,
                                rotate: [0, 15, -15, 0],
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.1, ease: 'easeOut' }}
                            style={{ right: `${80 + emote.x}px`, bottom: '60px', position: 'absolute', zIndex: 50 }}
                            className="pointer-events-none text-2xl select-none filter drop-shadow-md"
                        >
                            {emote.text}
                        </motion.span>
                    ))}
                </AnimatePresence>

                {/* Main Admin Character Illustration */}
                <motion.img
                    src={imageSrc}
                    alt="Admin Illustration"
                    animate={{ y: [0, -6, 0], rotate: [0, 1.2, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCharacterClick}
                    className="admin-welcome-img cursor-pointer transition-all drop-shadow-md"
                    title="Klik aku untuk interaksi karakternya! ✨"
                />
            </div>
        </motion.div>
    );
}
