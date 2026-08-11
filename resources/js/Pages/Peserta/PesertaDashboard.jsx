import React from 'react';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import { auth } from '../../services/api';
import '../../../css/Peserta/DashboardPeserta.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.5" />
        </svg>
    );
}

export default function PesertaDashboard({ onNavigate }) {
    const user = auth.getUser();
    const displayName = user?.name || 'Nadine';
    const [showInstructionModal, setShowInstructionModal] = React.useState(false);
    const [understood, setUnderstood] = React.useState(false);

    const discTraits = [
        {
            letter: 'D',
            title: 'Dominance',
            subtitle: 'Bagaimana kamu menghadapi tantangan',
            description: 'Tegas & berorientasi pada hasil',
        },
        {
            letter: 'I',
            title: 'Influence',
            subtitle: 'Bagaimana kamu memengaruhi orang lain',
            description: 'Antusias, komunikatif, persuasif.',
        },
        {
            letter: 'S',
            title: 'Steadiness',
            subtitle: 'Bagaimana kamu menghadapi perubahan',
            description: 'Sabar, suportif, konsisten.',
        },
        {
            letter: 'C',
            title: 'Conscientiousness',
            subtitle: 'Bagaimana kamu menghadapi aturan dan detail',
            description: 'Analitis, teliti, sistematis.',
        },
    ];

    const handleStartTest = () => {
        setShowInstructionModal(true);
    };

    const confirmStartTest = () => {
        setShowInstructionModal(false);
        if (onNavigate) {
            onNavigate('/peserta/tes');
        } else {
            window.location.href = '/peserta/tes';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#C4F5EC] via-[#D5FAF3] to-[#C8F7EF] flex flex-col justify-between relative overflow-x-hidden selection:bg-[#52bce3] selection:text-white peserta-dashboard-page">
            {/* Top Navigation */}
            <Navbar activeTab="dasbor" onNavigate={onNavigate} />

            {/* Decorative Soft Circular Glow Blob in Background */}
            <div className="absolute -top-16 -right-16 w-[450px] h-[450px] rounded-full bg-white/40 filter blur-2xl pointer-events-none z-0" />

            {/* Decorative Floating Stars in Background */}
            <div className="absolute top-14 right-[38%] w-7 h-7 filter blur-[1.5px] opacity-70 pointer-events-none z-0 hidden md:block star-anim-1">
                <StarShape color="#FACC15" />
            </div>
            <div className="absolute top-28 right-[27%] w-7 h-7 filter blur-[2px] opacity-65 pointer-events-none z-0 hidden md:block star-anim-2">
                <StarShape color="#4ADE80" />
            </div>
            <div className="absolute top-12 right-[17%] w-8 h-8 filter blur-[2px] opacity-75 pointer-events-none z-0 hidden md:block star-anim-3">
                <StarShape color="#38BDF8" />
            </div>
            <div className="absolute top-24 right-[8%] w-8 h-8 filter blur-[2px] opacity-70 pointer-events-none z-0 hidden md:block star-anim-1">
                <StarShape color="#F87171" />
            </div>
            <div className="absolute top-36 right-[20%] w-5 h-5 filter blur-[1.5px] opacity-60 pointer-events-none z-0 hidden md:block star-anim-2">
                <StarShape color="#A855F7" />
            </div>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-4 pb-10 w-full flex-1 relative z-10 peserta-main-container">
                {/* Greeting Section */}
                <div className="mb-6">
                    <h1 className="peserta-heading-primary">
                        Halo, {displayName}!
                    </h1>
                    <p className="peserta-heading-subtitle mt-1">
                        Siap untuk lebih mengenal kepribadianmu?
                    </p>
                </div>

                {/* Top Cards Grid (Kenali Dirimu & Progresmu) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
                    {/* Left Card: Kenali Dirimu */}
                    <div className="lg:col-span-8 peserta-hero-card p-5 md:p-6 relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-4">
                        {/* Text & CTA */}
                        <div className="sm:w-3/5 space-y-2.5 z-10">
                            <h2 className="peserta-card-title">
                                Kenali Dirimu
                            </h2>
                            <p className="peserta-card-desc leading-snug">
                                Lakukan Tes DISC dan temukan sisi unikmu.
                            </p>
                            <p className="peserta-card-desc leading-snug">
                                AI kami akan membantu menentukan hasilnya
                            </p>

                            <div className="pt-3">
                                <button
                                    onClick={handleStartTest}
                                    className="peserta-btn-test"
                                >
                                    Lakukan Tes
                                </button>
                            </div>
                        </div>

                        {/* Right Characters Illustration */}
                        <div className="sm:w-2/5 flex items-end justify-center gap-2 sm:gap-3 z-10 relative h-44 sm:h-48 shrink-0">
                            <img
                                src="/Assets/PrempuanKiri.png"
                                alt="Perempuan Kiri"
                                className="h-40 sm:h-44 w-auto object-contain drop-shadow-sm mr-1 sm:mr-2 z-10 hover:scale-105 transition-transform duration-300"
                            />
                            <img
                                src="/Assets/PrempuanKanan.png"
                                alt="Perempuan Kanan"
                                className="h-40 sm:h-44 w-auto object-contain drop-shadow-sm z-0 hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    </div>

                    {/* Right Card: Progresmu */}
                    <div className="lg:col-span-4 peserta-hero-card p-5 md:p-6 flex flex-col items-center justify-between text-center min-h-[220px]">
                        <h2 className="peserta-card-title">
                            Progresmu
                        </h2>

                        <div className="my-auto py-2">
                            <span className="peserta-stat-num">
                                0
                            </span>{' '}
                            <span className="peserta-stat-unit">
                                kali
                            </span>
                        </div>

                        <div className="w-full peserta-stat-badge text-center select-none">
                            Belum ada Percobaan
                        </div>
                    </div>
                </div>

                {/* Bottom 2x2 DISC Trait Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {discTraits.map((trait, index) => (
                        <div
                            key={index}
                            className="peserta-disc-card group"
                        >
                            {/* Circle Letter Badge */}
                            <div className="peserta-disc-badge">
                                {trait.letter}
                            </div>

                            {/* Info Text */}
                            <div>
                                <h3 className="peserta-disc-title group-hover:text-[#257393] transition-colors">
                                    {trait.title}
                                </h3>
                                <p className="peserta-disc-subtitle">
                                    {trait.subtitle}
                                </p>
                                <p className="peserta-disc-detail">
                                    {trait.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Section: Bagaimana Langkahnya? (Teal Banner) */}
                <div className="peserta-step-banner my-8 text-white relative overflow-hidden">
                    {/* Top Pill Badge */}
                    <div className="flex justify-center mb-5">
                        <div className="peserta-step-pill">
                            Bagaimana Langkahnya?
                        </div>
                    </div>

                    {/* 3 Step Cards Row */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
                        {/* Step 1 */}
                        <div className="peserta-step-box w-full max-w-[180px]">
                            <span className="peserta-step-num">
                                01
                            </span>
                            <h3 className="peserta-step-title">
                                Jawab
                            </h3>
                            <p className="peserta-step-desc">
                                24 Pertanyaan tentang dirimu
                            </p>
                        </div>

                        {/* Arrow 1 */}
                        <svg className="w-8 h-8 text-white hidden md:block shrink-0 opacity-90 peserta-arrow-anim" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.1761 0.0599915L22.7576 7.34276e-06L22.7875 2.29075L25.0783 2.26076L25.1083 4.5515L27.399 4.52151L27.429 6.81225L29.7198 6.78226L29.7497 9.073L32.0405 9.04301L32.0705 11.3338L34.3612 11.3038L34.3912 13.5945L36.682 13.5645L36.712 15.8553L39.0027 15.8253L39.0327 18.116L41.3234 18.086L41.3834 22.6675L39.0927 22.6975L39.1227 24.9882L36.8319 25.0182L36.8619 27.309L34.5712 27.339L34.6012 29.6297L32.3104 29.6597L32.3404 31.9504L30.0497 31.9804L30.0797 34.2712L27.7889 34.3012L27.8189 36.5919L25.5282 36.6219L25.5582 38.9126L23.2674 38.9426L23.2974 41.2334L18.7159 41.2934L18.566 29.8397L0.240016 30.0796L7.91324e-05 11.7536L18.326 11.5137L18.1761 0.0599915ZM22.8775 9.16298L22.9675 16.0352L4.64155 16.2751L4.76152 25.4381L23.0875 25.1982L23.1774 32.0704L25.4682 32.0404L25.4382 29.7497L27.7289 29.7197L27.6989 27.4289L29.9897 27.399L29.9597 25.1082L32.2504 25.0782L32.2204 22.7875L34.5112 22.7575L34.4512 18.176L32.1605 18.206L32.1305 15.9152L29.8397 15.9452L29.8097 13.6545L27.519 13.6845L27.489 11.3937L25.1983 11.4237L25.1683 9.13299L22.8775 9.16298Z" fill="currentColor"/>
                        </svg>

                        <svg className="w-5 h-5 text-white block md:hidden shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>

                        {/* Step 2 */}
                        <div className="peserta-step-box w-full max-w-[180px]">
                            <span className="peserta-step-num">
                                02
                            </span>
                            <h3 className="peserta-step-title">
                                Analisis
                            </h3>
                            <p className="peserta-step-desc">
                                AI menganalisis responmu
                            </p>
                        </div>

                        {/* Arrow 2 */}
                        <svg className="w-8 h-8 text-white hidden md:block shrink-0 opacity-90 peserta-arrow-anim-delay" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.1761 0.0599915L22.7576 7.34276e-06L22.7875 2.29075L25.0783 2.26076L25.1083 4.5515L27.399 4.52151L27.429 6.81225L29.7198 6.78226L29.7497 9.073L32.0405 9.04301L32.0705 11.3338L34.3612 11.3038L34.3912 13.5945L36.682 13.5645L36.712 15.8553L39.0027 15.8253L39.0327 18.116L41.3234 18.086L41.3834 22.6675L39.0927 22.6975L39.1227 24.9882L36.8319 25.0182L36.8619 27.309L34.5712 27.339L34.6012 29.6297L32.3104 29.6597L32.3404 31.9504L30.0497 31.9804L30.0797 34.2712L27.7889 34.3012L27.8189 36.5919L25.5282 36.6219L25.5582 38.9126L23.2674 38.9426L23.2974 41.2334L18.7159 41.2934L18.566 29.8397L0.240016 30.0796L7.91324e-05 11.7536L18.326 11.5137L18.1761 0.0599915ZM22.8775 9.16298L22.9675 16.0352L4.64155 16.2751L4.76152 25.4381L23.0875 25.1982L23.1774 32.0704L25.4682 32.0404L25.4382 29.7497L27.7289 29.7197L27.6989 27.4289L29.9897 27.399L29.9597 25.1082L32.2504 25.0782L32.2204 22.7875L34.5112 22.7575L34.4512 18.176L32.1605 18.206L32.1305 15.9152L29.8397 15.9452L29.8097 13.6545L27.519 13.6845L27.489 11.3937L25.1983 11.4237L25.1683 9.13299L22.8775 9.16298Z" fill="currentColor"/>
                        </svg>

                        <svg className="w-5 h-5 text-white block md:hidden shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>

                        {/* Step 3 */}
                        <div className="peserta-step-box w-full max-w-[180px]">
                            <span className="peserta-step-num">
                                03
                            </span>
                            <h3 className="peserta-step-title">
                                Dapatkan
                            </h3>
                            <p className="peserta-step-desc">
                                Unduh hasil tes DISC mu
                            </p>
                        </div>
                    </div>
                </div>

                {/* Section: Yang akan kamu dapatkan */}
                <div className="my-8">
                    <h2 className="peserta-section-title mb-4">
                        Yang akan kamu dapatkan
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {/* Card 1: Profil DISC */}
                        <div className="peserta-benefit-card flex flex-col justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg className="w-6.5 h-6.5" viewBox="0 0 24 24" fill="none">
                                        <rect x="3" y="12" width="4" height="8" rx="1" fill="#22c55e" />
                                        <rect x="10" y="6" width="4" height="14" rx="1" fill="#dc2626" />
                                        <rect x="17" y="3" width="4" height="17" rx="1" fill="#2563eb" />
                                    </svg>
                                </div>
                                <h3 className="peserta-benefit-title">
                                    Profil DISC
                                </h3>
                            </div>
                            <p className="peserta-benefit-desc">
                                Temukan dominasi kepribadianmu
                            </p>
                        </div>

                        {/* Card 2: Kekuatan */}
                        <div className="peserta-benefit-card flex flex-col justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg className="w-6.5 h-6.5 text-[#f59e0b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h3 className="peserta-benefit-title">
                                    Kekuatan
                                </h3>
                            </div>
                            <p className="peserta-benefit-desc">
                                Apa yang secara alami mendorong dirimu
                            </p>
                        </div>

                        {/* Card 3: Komunikasi */}
                        <div className="peserta-benefit-card flex flex-col justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg className="w-6.5 h-6.5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="#cbd5e1" />
                                        <circle cx="8" cy="10" r="1.2" fill="#475569" />
                                        <circle cx="12" cy="10" r="1.2" fill="#475569" />
                                        <circle cx="16" cy="10" r="1.2" fill="#475569" />
                                    </svg>
                                </div>
                                <h3 className="peserta-benefit-title">
                                    Komunikasi
                                </h3>
                            </div>
                            <p className="peserta-benefit-desc">
                                Belajar bagaimana kamu berinteraksi
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />

            {/* Instruction Popup Modal */}
            {showInstructionModal && (
                <div className="modal-overlay" onClick={() => setShowInstructionModal(false)}>
                    <div className="instruction-modal-card" onClick={(e) => e.stopPropagation()}>
                        {/* Top Teal Header */}
                        <div className="instruction-header-bar">
                            INSTRUKSI PENGERJAAN SOAL
                        </div>

                        {/* Modal Body */}
                        <div className="instruction-modal-body">
                            <h2 className="instruction-modal-title">
                                Cara Mengerjakan Tes DISC
                            </h2>

                            <ul className="instruction-bullet-list">
                                <li>• Baca setiap kelompok pernyataan dengan teliti.</li>
                                <li>
                                    • Pilih <strong>1</strong> pernyataan yang <strong>PALING sesuai</strong> dengan diri Anda.
                                </li>
                                <li>
                                    • Pilih <strong>1</strong> pernyataan yang <strong>PALING TIDAK sesuai</strong> dengan diri Anda.
                                </li>
                                <li>• Jawab secara spontan dan jujur sesuai diri Anda.</li>
                            </ul>

                            <p className="instruction-note">
                                Ingat, Tidak ada jawaban benar atau salah.
                            </p>

                            {/* Checkbox Confirmation */}
                            <div 
                                className="instruction-checkbox-container"
                                onClick={() => setUnderstood(!understood)}
                            >
                                <div className={`instruction-checkbox ${understood ? 'checked' : ''}`}>
                                    {understood && (
                                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                                <span className="instruction-checkbox-label">
                                    Saya telah memahami instruksi pengerjaan.
                                </span>
                            </div>

                            {/* Action Buttons */}
                            <div className="instruction-modal-actions">
                                <button
                                    type="button"
                                    className="btn-cancel-modal"
                                    onClick={() => setShowInstructionModal(false)}
                                >
                                    Batal
                                </button>

                                <button
                                    type="button"
                                    className="btn-start-modal"
                                    disabled={!understood}
                                    onClick={confirmStartTest}
                                >
                                    Mulai
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
