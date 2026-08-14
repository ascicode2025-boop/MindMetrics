import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CommandPaletteModal({ isOpen, onClose, onNavigate, onOpenModal }) {
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);

    const commands = [
        {
            id: 'start-test',
            title: 'Mulai Tes DISC Baru',
            desc: 'Kerjakan 24 soal analisis kepribadian',
            icon: '🚀',
            category: 'Aksi Utamakan',
            action: () => {
                onClose();
                if (onNavigate) onNavigate('/peserta/tes');
            },
        },
        {
            id: 'view-results',
            title: 'Lihat Hasil & Riwayat Tes',
            desc: 'Buka daftar seluruh riwayat hasil tes kepribadianmu',
            icon: '📊',
            category: 'Navigasi',
            action: () => {
                onClose();
                if (onNavigate) onNavigate('/peserta/daftar-hasil');
            },
        },
        {
            id: 'compatibility',
            title: 'Cek Kompatibilitas Tim & Pasangan',
            desc: 'Bandingkan tipe DISC kamu dengan orang lain',
            icon: '💡',
            category: 'Fitur Interaktif',
            action: () => {
                onClose();
                if (onNavigate) {
                    onNavigate('/peserta/dashboard', { openModal: 'compatibility' });
                } else {
                    window.location.href = '/peserta/dashboard?openModal=compatibility';
                }
            },
        },
        {
            id: 'simulator',
            title: 'Workplace Scenario Simulator',
            desc: 'Uji naluri kepemimpinan & keselarasan respon kerjamu secara interaktif',
            icon: '🎮',
            category: 'Fitur Interaktif',
            action: () => {
                onClose();
                if (onNavigate) {
                    onNavigate('/peserta/dashboard', { openModal: 'simulator' });
                } else {
                    window.location.href = '/peserta/dashboard?openModal=simulator';
                }
            },
        },
        {
            id: 'profile',
            title: 'Pengaturan Profil Saya',
            desc: 'Ubah nama lengkap dan foto profil',
            icon: '👤',
            category: 'Pengaturan',
            action: () => {
                onClose();
                if (onNavigate) onNavigate('/peserta/profil');
            },
        },
        {
            id: 'dashboard',
            title: 'Kembali ke Dasbor Utama',
            desc: 'Buka halaman beranda dasbor peserta',
            icon: '🏠',
            category: 'Navigasi',
            action: () => {
                onClose();
                if (onNavigate) onNavigate('/peserta/dashboard');
            },
        },
    ];

    const filteredCommands = commands.filter((cmd) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
            cmd.title.toLowerCase().includes(q) ||
            cmd.desc.toLowerCase().includes(q) ||
            cmd.category.toLowerCase().includes(q)
        );
    });

    // Reset selection index when query changes
    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    // Keyboard navigation inside palette (ArrowUp, ArrowDown, Enter, Escape)
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % Math.max(filteredCommands.length, 1));
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(filteredCommands.length, 1));
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredCommands[selectedIndex]) {
                    filteredCommands[selectedIndex].action();
                }
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, filteredCommands, selectedIndex, onClose]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#071626]/75 backdrop-blur-md z-[9999] flex items-start justify-center pt-16 sm:pt-24 px-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.92, y: -20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.92, y: -20, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                    className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-100 overflow-hidden relative flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Top Search Input Row */}
                    <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                        <span className="text-xl pl-1">🔍</span>
                        <input
                            type="text"
                            autoFocus
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Ketik perintah atau cari fitur (contoh: 'Mulai Tes', 'Profil')..."
                            className="w-full bg-transparent text-sm sm:text-base font-bold text-slate-800 outline-none placeholder:text-slate-400"
                        />
                        <span className="text-[10px] font-extrabold text-slate-400 bg-white px-2 py-1 rounded-lg border border-slate-200 shadow-2xs shrink-0">
                            ESC
                        </span>
                    </div>

                    {/* Command List Container */}
                    <div className="max-h-[360px] overflow-y-auto p-2">
                        {filteredCommands.length === 0 ? (
                            <div className="py-8 text-center text-slate-400">
                                <span className="text-3xl block mb-2">🔍</span>
                                <p className="text-xs font-bold">Tidak ada perintah yang cocok dengan "{query}"</p>
                            </div>
                        ) : (
                            filteredCommands.map((cmd, idx) => {
                                const isSelected = idx === selectedIndex;
                                return (
                                    <motion.div
                                        key={cmd.id}
                                        whileHover={{ scale: 1.01 }}
                                        onClick={cmd.action}
                                        onMouseEnter={() => setSelectedIndex(idx)}
                                        className={`p-3 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3 ${
                                            isSelected
                                                ? 'bg-gradient-to-r from-[#257393] to-[#398FA7] text-white shadow-md'
                                                : 'hover:bg-slate-50 text-slate-700'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div
                                                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                                                    isSelected ? 'bg-white/20' : 'bg-slate-100'
                                                }`}
                                            >
                                                {cmd.icon}
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className={`text-xs sm:text-sm font-extrabold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                                                    {cmd.title}
                                                </h4>
                                                <p className={`text-[11px] font-medium truncate ${isSelected ? 'text-cyan-100' : 'text-slate-400'}`}>
                                                    {cmd.desc}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0 uppercase tracking-wider ${
                                                isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                                            }`}
                                        >
                                            {cmd.category}
                                        </span>
                                    </motion.div>
                                );
                            })
                        )}
                    </div>

                    {/* Bottom Shortcut Footer */}
                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                                <kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px] text-slate-600">↑↓</kbd> Navigasi
                            </span>
                            <span className="flex items-center gap-1">
                                <kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px] text-slate-600">↵</kbd> Pilih
                            </span>
                        </div>
                        <span>MindMetrics Command Palette</span>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
