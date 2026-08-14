import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Cute Illustrated Presets
const PRESET_AVATARS = [
    { id: 'cat', name: 'Kucing Imut', emoji: '🐱', bg: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)', color: '#e11d48' },
    { id: 'fox', name: 'Rubah Cerdas', emoji: '🦊', bg: 'linear-gradient(135deg, #F6D365 0%, #FDA085 100%)', color: '#ea580c' },
    { id: 'panda', name: 'Panda Santai', emoji: '🐼', bg: 'linear-gradient(135deg, #E0C3FC 0%, #8EC5FC 100%)', color: '#0284c7' },
    { id: 'dog', name: 'Doggy Setia', emoji: '🐶', bg: 'linear-gradient(135deg, #89F7FE 0%, #66A6FF 100%)', color: '#2563eb' },
    { id: 'rabbit', name: 'Kelinci Gemoy', emoji: '🐰', bg: 'linear-gradient(135deg, #FFD1FF 0%, #FAD0C4 100%)', color: '#db2777' },
    { id: 'bot', name: 'Robot Pintar', emoji: '🤖', bg: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', color: '#0d9488' },
    { id: 'astro', name: 'Astronot', emoji: '🚀', bg: 'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)', color: '#475569' },
    { id: 'unicorn', name: 'Unicorn', emoji: '🦄', bg: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', color: '#9333ea' },
    { id: 'lion', name: 'Singa Berani', emoji: '🦁', bg: 'linear-gradient(135deg, #fef9d7 0%, #d299c2 100%)', color: '#d97706' },
    { id: 'genius', name: 'Genius', emoji: '🎓', bg: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', color: '#059669' },
];

export default function AvatarStudioModal({ isOpen, onClose, currentAvatar, originalAvatar, onSaveAvatar }) {
    const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'presets'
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
            // Compress raw file to 400x400 JPEG max for fast API payload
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
                const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);

                setMasterPhoto(compressedDataUrl);
                setSelectedPreset(null);
                setActiveTab('upload');
            };
            img.src = rawResult;
        };
        reader.readAsDataURL(file);
    };

    const handleSelectPreset = (preset) => {
        setSelectedPreset(preset);

        // Generate SVG Canvas / Emoji Base64 for Preset Avatar
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        // Draw Gradient Background
        const grad = ctx.createLinearGradient(0, 0, 300, 300);
        grad.addColorStop(0, preset.bg.includes('#FF9A9E') ? '#FF9A9E' : preset.color);
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 300, 300);

        // Draw Emoji Icon
        ctx.font = '140px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(preset.emoji, 150, 155);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setMasterPhoto(dataUrl);
    };

    const handleSave = () => {
        if (masterPhoto) {
            onSaveAvatar({
                dataUrl: masterPhoto,
                originalDataUrl: masterPhoto
            });
            onClose();
        } else {
            onClose();
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-r from-[#5BBAD1] to-[#398FA7] text-white flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-xl">✨</span>
                            <div>
                                <h3 className="font-extrabold text-base sm:text-lg leading-tight">Studio Foto Profil & Avatar</h3>
                                <p className="text-xs text-cyan-100 font-medium">Unggah foto pribadi atau pilih avatar karakter yang tersedia!</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center font-bold text-sm transition-all cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex border-b border-gray-100 bg-gray-50/80 px-4 pt-2">
                        <button
                            type="button"
                            onClick={() => setActiveTab('upload')}
                            className={`flex-1 py-2.5 font-bold text-xs sm:text-sm transition-all border-b-2 cursor-pointer ${
                                activeTab === 'upload'
                                    ? 'border-[#398FA7] text-[#398FA7] bg-white rounded-t-xl shadow-xs'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            📷 Foto Profil
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('presets')}
                            className={`flex-1 py-2.5 font-bold text-xs sm:text-sm transition-all border-b-2 cursor-pointer ${
                                activeTab === 'presets'
                                    ? 'border-[#398FA7] text-[#398FA7] bg-white rounded-t-xl shadow-xs'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            🐰 Avatar Default
                        </button>
                    </div>

                    {/* Body Content */}
                    <div className="p-5 overflow-y-auto flex-1 space-y-5">
                        {/* Live Avatar Preview Circle */}
                        <div className="flex flex-col items-center justify-center">
                            <div className="relative group">
                                <div 
                                    className="w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 relative flex items-center justify-center shadow-lg transition-all"
                                    style={{
                                        background: 'linear-gradient(135deg, #4caac4 0%, #257393 100%)',
                                        boxShadow: '0 8px 25px rgba(37, 115, 147, 0.25)'
                                    }}
                                >
                                    <div className="w-full h-full rounded-full overflow-hidden bg-white relative flex items-center justify-center">
                                        {masterPhoto ? (
                                            <img
                                                src={masterPhoto}
                                                alt="Pratinjau Avatar"
                                                className="w-full h-full object-cover transition-all duration-200"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-cyan-50 text-[#398FA7] font-bold text-sm">
                                                <span className="text-3xl mb-1">📷</span>
                                                Pilih Foto / Avatar
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Upload Button */}
                            <div className="mt-4 flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-4 py-2 bg-[#E8F8FA] hover:bg-[#d0f1f7] text-[#398FA7] font-bold text-xs sm:text-sm rounded-full border border-[#BDE8F1] transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                                >
                                    📁 {masterPhoto ? 'Ganti Foto Profil' : 'Unggah Foto Baru'}
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                />
                            </div>
                        </div>

                        {/* Tab 2: Preset Avatar Characters */}
                        {activeTab === 'presets' && (
                            <div className="space-y-3 pt-2">
                                <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider text-center">
                                    🐻 Pilih Karakter Avatar Default:
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                    {PRESET_AVATARS.map((preset) => (
                                        <motion.button
                                            key={preset.id}
                                            type="button"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleSelectPreset(preset)}
                                            className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                                                selectedPreset?.id === preset.id
                                                    ? 'border-[#398FA7] bg-[#E8F8FA] ring-2 ring-[#398FA7]/40 shadow-md'
                                                    : 'border-gray-200 hover:border-gray-300 bg-white'
                                            }`}
                                        >
                                            <div 
                                                className="w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-sm"
                                                style={{ background: preset.bg }}
                                            >
                                                {preset.emoji}
                                            </div>
                                            <span className="text-xs font-bold text-gray-700 text-center leading-tight">
                                                {preset.name}
                                            </span>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-200 text-gray-700 font-bold text-xs sm:text-sm rounded-full hover:bg-gray-300 transition-all cursor-pointer"
                        >
                            Batal
                        </button>
                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={handleSave}
                            className="px-5 py-2 bg-gradient-to-r from-[#5BBAD1] to-[#398FA7] text-white font-bold text-xs sm:text-sm rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
                        >
                            ✨ Simpan Foto Profil
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
