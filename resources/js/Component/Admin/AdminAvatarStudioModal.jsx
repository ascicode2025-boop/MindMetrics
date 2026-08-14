import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Exclusive Admin Executive Character Presets
const ADMIN_PRESET_AVATARS = [
    { id: 'chief', name: 'Komandan Strategis', emoji: '👑', bg: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)', color: '#F59E0B', badge: 'Chief Admin' },
    { id: 'officer', name: 'Direktur Eksekutif', emoji: '👔', bg: 'linear-gradient(135deg, #257393 0%, #1D5C76 100%)', color: '#38BDF8', badge: 'Executive' },
    { id: 'architect', name: 'Arsitek Sistem', emoji: '👓', bg: 'linear-gradient(135deg, #0F766E 0%, #115E59 100%)', color: '#2DD4BF', badge: 'Sys Arch' },
    { id: 'security', name: 'Keamanan System', emoji: '🛡️', bg: 'linear-gradient(135deg, #312E81 0%, #1E1B4B 100%)', color: '#818CF8', badge: 'Security' },
    { id: 'commander', name: 'Analisis & Metrik Utama', emoji: '📊', bg: 'linear-gradient(135deg, #7C2D12 0%, #451A03 100%)', color: '#FB923C', badge: 'Data Lead' },
    { id: 'tech', name: 'Pemimpin Teknologi', emoji: '⚡', bg: 'linear-gradient(135deg, #581C87 0%, #3B0764 100%)', color: '#C084FC', badge: 'Tech Lead' },
    { id: 'global', name: 'Pengelola Sistem', emoji: '🌐', bg: 'linear-gradient(135deg, #1E3A8A 0%, #172554 100%)', color: '#60A5FA', badge: 'Manager' },
    { id: 'strategy', name: 'Strategi Eksekutif', emoji: '💼', bg: 'linear-gradient(135deg, #064E3B 0%, #022C22 100%)', color: '#34D399', badge: 'Strategy' },
    { id: 'governor', name: 'Gubernur Sistem', emoji: '🏆', bg: 'linear-gradient(135deg, #854D0E 0%, #422006 100%)', color: '#FBBF24', badge: 'Governor' },
    { id: 'specialist', name: 'Spesialis Performa', emoji: '🎯', bg: 'linear-gradient(135deg, #881337 0%, #4C0519 100%)', color: '#F43F5E', badge: 'Specialist' },
];

export default function AdminAvatarStudioModal({ isOpen, onClose, currentAvatar, originalAvatar, onSaveAvatar }) {
    const [activeTab, setActiveTab] = useState('presets'); // 'presets' | 'upload'
    const [masterPhoto, setMasterPhoto] = useState(originalAvatar || currentAvatar || null);
    const [selectedPreset, setSelectedPreset] = useState(null);

    const fileInputRef = useRef(null);

    useEffect(() => {
        const bestOriginal = originalAvatar || currentAvatar || null;
        if (bestOriginal) {
            setMasterPhoto(bestOriginal);
        }
    }, [originalAvatar, currentAvatar]);

    if (!isOpen) return null;

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const rawResult = reader.result;
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const maxDim = 400;
                let width = img.width;
                let height = img.height;
                if (width > height) {
                    if (width > maxDim) {
                        height = Math.round((height * maxDim) / width);
                        width = maxDim;
                    }
                } else {
                    if (height > maxDim) {
                        width = Math.round((width * maxDim) / height);
                        height = maxDim;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                const compressedBase64 = canvas.toDataURL('image/jpeg', 0.88);

                setMasterPhoto(compressedBase64);
                setSelectedPreset(null);
            };
            img.src = rawResult;
        };
        reader.readAsDataURL(file);
    };

    // Generate SVG Canvas for Admin Preset Character
    const generatePresetBase64 = (preset) => {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        // Draw Premium Radial / Linear Gradient Background
        const grad = ctx.createLinearGradient(0, 0, 300, 300);
        grad.addColorStop(0, '#1E293B');
        grad.addColorStop(1, '#0F172A');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 300, 300);

        // Outer Ring Accent
        ctx.lineWidth = 12;
        ctx.strokeStyle = preset.color || '#38BDF8';
        ctx.beginPath();
        ctx.arc(150, 150, 138, 0, 2 * Math.PI);
        ctx.stroke();

        // Draw Emoji Icon Center
        ctx.font = '115px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(preset.emoji, 150, 145);

        return canvas.toDataURL('image/png');
    };

    const handleSave = () => {
        let finalDataUrl = null;
        let originalDataUrl = masterPhoto;

        if (selectedPreset) {
            finalDataUrl = generatePresetBase64(selectedPreset);
            originalDataUrl = finalDataUrl;
        } else if (masterPhoto) {
            finalDataUrl = masterPhoto;
        } else {
            return;
        }

        if (onSaveAvatar) {
            onSaveAvatar({
                dataUrl: finalDataUrl,
                originalDataUrl: originalDataUrl,
            });
        }
        onClose();
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#071626]/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4 sm:p-6"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.9, y: 20, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                    className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden relative flex flex-col max-h-[90vh]"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="p-5 sm:p-6 bg-gradient-to-r from-[#257393] to-[#398FA7] text-white flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-xl font-bold border border-white/30">
                                👑
                            </div>
                            <div>
                                <h3 className="font-extrabold text-base sm:text-lg leading-tight">Studio Avatar Administrator</h3>
                                <p className="text-xs text-cyan-100 font-medium">Pilih karakter eksekutif atau unggah foto resmi</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex border-b border-slate-100 bg-slate-50/80 px-4 pt-2">
                        <button
                            type="button"
                            onClick={() => setActiveTab('presets')}
                            className={`flex-1 py-3 text-xs font-extrabold border-b-2 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                activeTab === 'presets'
                                    ? 'border-[#257393] text-[#257393] bg-white rounded-t-2xl shadow-2xs'
                                    : 'border-transparent text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            <span>👑 Karakter Eksekutif Admin</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('upload')}
                            className={`flex-1 py-3 text-xs font-extrabold border-b-2 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                activeTab === 'upload'
                                    ? 'border-[#257393] text-[#257393] bg-white rounded-t-2xl shadow-2xs'
                                    : 'border-transparent text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            <span>📷 Unggah Foto Berkas</span>
                        </button>
                    </div>

                    {/* Modal Body */}
                    <div className="p-6 overflow-y-auto space-y-6 flex-1">
                        {/* Live Avatar Preview Circle */}
                        <div className="flex flex-col items-center justify-center">
                            <div className="relative">
                                <div className="w-28 h-28 rounded-full bg-slate-900 p-1 shadow-xl border-4 border-[#257393]/30 overflow-hidden flex items-center justify-center">
                                    {selectedPreset ? (
                                        <div
                                            style={{ background: selectedPreset.bg }}
                                            className="w-full h-full rounded-full flex flex-col items-center justify-center text-4xl shadow-inner relative"
                                        >
                                            <span>{selectedPreset.emoji}</span>
                                            <span className="text-[8px] font-black text-white uppercase tracking-tighter bg-black/40 px-1.5 py-0.5 rounded-full mt-0.5">
                                                {selectedPreset.badge}
                                            </span>
                                        </div>
                                    ) : masterPhoto ? (
                                        <img src={masterPhoto} alt="Pratinjau Avatar Admin" className="w-full h-full object-cover rounded-full" />
                                    ) : (
                                        <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-white text-3xl font-black">
                                            👑
                                        </div>
                                    )}
                                </div>
                            </div>
                            <p className="text-xs font-bold text-slate-500 mt-2">
                                {selectedPreset ? selectedPreset.name : masterPhoto ? 'Foto Kustom Pilihan' : 'Pilih Karakter Admin'}
                            </p>
                        </div>

                        {/* Tab Content 1: Preset Admin Characters */}
                        {activeTab === 'presets' && (
                            <div className="space-y-3">
                                <label className="block text-xs font-extrabold text-slate-700">
                                    Pilih Karakter Eksekutif Administrator (Khusus Admin):
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                    {ADMIN_PRESET_AVATARS.map((preset) => {
                                        const isSelected = selectedPreset?.id === preset.id;
                                        return (
                                            <motion.button
                                                key={preset.id}
                                                type="button"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setSelectedPreset(preset)}
                                                className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                                                    isSelected
                                                        ? 'border-[#257393] bg-cyan-50/80 shadow-md ring-2 ring-[#257393]/30'
                                                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                                                }`}
                                            >
                                                <div
                                                    style={{ background: preset.bg }}
                                                    className="w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-sm text-white"
                                                >
                                                    {preset.emoji}
                                                </div>
                                                <span className="text-[10px] font-extrabold text-slate-800 text-center leading-tight">
                                                    {preset.name}
                                                </span>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Tab Content 2: Custom File Upload */}
                        {activeTab === 'upload' && (
                            <div className="space-y-4 text-center">
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                    accept="image/png, image/jpeg, image/webp"
                                    className="hidden"
                                />
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="border-2 border-dashed border-slate-300 hover:border-[#257393] rounded-3xl p-8 bg-slate-50/50 hover:bg-cyan-50/30 transition-all cursor-pointer flex flex-col items-center gap-2 group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-cyan-100/70 text-[#257393] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                        📁
                                    </div>
                                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-800">Klik untuk Unggah Berkas Foto</h4>
                                    <p className="text-[11px] font-medium text-slate-400">Format PNG, JPG, atau WEBP (Maksimal 5MB)</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Action Buttons */}
                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-2xl transition-all cursor-pointer"
                        >
                            Batal
                        </button>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            type="button"
                            onClick={handleSave}
                            disabled={!selectedPreset && !masterPhoto}
                            className="px-6 py-2.5 bg-gradient-to-r from-[#257393] to-[#398FA7] text-white text-xs font-extrabold rounded-2xl shadow-md transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                        >
                            <span>💾 Simpan Avatar Admin</span>
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
