import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import { PdfCoverPage, PdfReportPage } from '../../Component/Peserta/Pdf';
import { auth, discApi } from '../../services/api';
import '../../../css/Footer.css';
import '../../../css/Peserta/HasilPdf.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={color} opacity="0.65" />
        </svg>
    );
}

export default function HasilPdf({ onNavigate }) {
    const [pdfUrl, setPdfUrl]             = useState(null);
    const [isGenerating, setIsGenerating] = useState(true);
    const [errorMsg, setErrorMsg]         = useState(null);
    const [showSuccess, setShowSuccess]   = useState(false);
    const [discResult, setDiscResult]     = useState(null);

    const page1Ref = useRef(null);
    const page2Ref = useRef(null);

    const user     = auth.getUser();
    const userName = user?.name?.toUpperCase() || 'PESERTA';

    // Load DISC result
    useEffect(() => {
        const cached = localStorage.getItem('disc_result');
        if (cached) {
            try {
                setDiscResult(JSON.parse(cached));
                return;
            } catch {}
        }
        discApi.getResult()
            .then(res => { if (res.data?.result) setDiscResult(res.data.result); })
            .catch(() => {});
    }, []);

    // Generate PDF once discResult is loaded
    useEffect(() => {
        if (!discResult) return;

        let isMounted = true;

        const timer = setTimeout(async () => {
            try {
                // Preload libraries concurrently
                const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
                    import('html2canvas'),
                    import('jspdf')
                ]);

                if (!isMounted || !page1Ref.current || !page2Ref.current) return;

                const canvasOpt = {
                    scale: 1.5,
                    useCORS: true,
                    logging: false,
                    width: 794,
                    height: 1123,
                    windowWidth: 794,
                    windowHeight: 1123,
                    backgroundColor: '#ffffff',
                };

                // Render both pages in parallel for ultra-fast performance
                const [canvas1, canvas2] = await Promise.all([
                    html2canvas(page1Ref.current, canvasOpt),
                    html2canvas(page2Ref.current, canvasOpt)
                ]);

                if (!isMounted) return;

                const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
                pdf.addImage(canvas1.toDataURL('image/jpeg', 0.88), 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
                pdf.addPage();
                pdf.addImage(canvas2.toDataURL('image/jpeg', 0.88), 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

                const blob    = pdf.output('blob');
                const blobUrl = URL.createObjectURL(blob);

                setPdfUrl(blobUrl);
                setIsGenerating(false);
            } catch (err) {
                console.error('PDF generation error:', err);
                if (isMounted) {
                    setErrorMsg('Gagal membuat PDF. Silakan coba lagi.');
                    setIsGenerating(false);
                }
            }
        }, 100);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [discResult]);

    const handleDownload = () => {
        if (!pdfUrl) return;
        const a = document.createElement('a');
        a.href     = pdfUrl;
        a.download = `Laporan_Hasil_DISC_${userName.replace(/\s+/g, '_')}.pdf`;
        a.click();
        setShowSuccess(true);
    };

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2,'0')}/${String(today.getMonth()+1).padStart(2,'0')}/${today.getFullYear()}`;
    const dateStrFull = today.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

    // Build discResultData for PdfReportPage
    const discResultData = discResult ? {
        trait:         `${discResult.profile_name} (${discResult.dominant_profile})`,
        tagline:       discResult.profile_tagline,
        quote:         discResult.profile_quote ? `*${discResult.profile_quote}*` : '',
        summary:       discResult.ai_about?.split(/\n+/)[0] || '',
        communication: discResult.ai_communication || '',
        d: Math.round(discResult.percent_d ?? 0),
        i: Math.round(discResult.percent_i ?? 0),
        s: Math.round(discResult.percent_s ?? 0),
        c: Math.round(discResult.percent_c ?? 0),
    } : { trait: '—', tagline: '—', quote: '', summary: '', communication: '', d: 0, i: 0, s: 0, c: 0 };



    /* ── Render target — di luar viewport, tidak mempengaruhi layout ── */
    const hiddenStyle = {
        position:   'fixed',
        top:        '-9999px',
        left:       '0px',
        width:      '794px',
        zIndex:     -999,
        pointerEvents: 'none',
    };

    return (
        <div className="hasilpdf-page">

            {/* ── Off-screen render targets untuk html2canvas ── */}
            <div style={hiddenStyle}>
                <div ref={page1Ref}>
                    <PdfCoverPage userName={userName} dateStr={dateStr} />
                </div>
            </div>
            <div style={{ ...hiddenStyle, top: '-12000px' }}>
                <div ref={page2Ref}>
                    <PdfReportPage
                        userName={userName}
                        assessmentDate={dateStrFull}
                        discResult={discResultData}
                    />
                </div>
            </div>

            {/* ── Floating Stars ── */}
            <div className="hasilpdf-bg-glow" />
            {[
                { top:'120px', right:'35%', w:'28px', color:'#FACC15', cls:'star-anim-1' },
                { top:'180px', right:'22%', w:'26px', color:'#4ADE80', cls:'star-anim-2' },
                { top:'100px', right:'12%', w:'32px', color:'#38BDF8', cls:'star-anim-3' },
                { top:'160px', right:'5%',  w:'28px', color:'#F87171', cls:'star-anim-1' },
            ].map((s, i) => (
                <div key={i} className={`hasilpdf-star-wrapper ${s.cls}`}
                    style={{ top: s.top, right: s.right, width: s.w, height: s.w }}>
                    <StarShape color={s.color} />
                </div>
            ))}

            {/* ── Navbar ── */}
            <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />

            {/* ── Main ── */}
            <main className="hasilpdf-main-container">

                {/* Tombol Unduh */}
                <div className="hasilpdf-top-actions">
                    <button
                        type="button"
                        className="hasilpdf-btn-download"
                        onClick={handleDownload}
                        disabled={isGenerating || !!errorMsg}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5"
                            strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>{isGenerating ? 'Menyiapkan...' : 'Unduh PDF'}</span>
                    </button>
                </div>

                {/* PDF Viewer Frame */}
                <div className="hasilpdf-viewer-card">
                    {isGenerating && (
                        <div className="hasilpdf-loading-box">
                            <div className="hasilpdf-spinner" />
                            <span>Menyiapkan Dokumen PDF...</span>
                        </div>
                    )}
                    {errorMsg && (
                        <div className="hasilpdf-loading-box">
                            <span style={{ color: '#e55' }}>{errorMsg}</span>
                        </div>
                    )}
                    {!isGenerating && !errorMsg && pdfUrl && (
                        <iframe
                            src={`${pdfUrl}#toolbar=1&view=FitH`}
                            className="hasilpdf-iframe"
                            title="Laporan Hasil DISC"
                        />
                    )}
                </div>

            </main>

            <Footer />

            {/* ── Modal Sukses Download (Beautified) ── */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#071626]/70 backdrop-blur-md z-[9999] flex items-center justify-center p-4 sm:p-6"
                        onClick={() => setShowSuccess(false)}
                        style={{ position: 'fixed', inset: 0 }}
                    >
                        <motion.div
                            initial={{ scale: 0.85, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 20, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 340, damping: 25 }}
                            className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-100 relative overflow-hidden flex flex-col items-center text-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Background Soft Glow */}
                            <div className="absolute -top-16 -right-16 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

                            {/* Top Close Button */}
                            <button
                                type="button"
                                onClick={() => setShowSuccess(false)}
                                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                title="Tutup"
                            >
                                ✕
                            </button>

                            {/* MetricBot Mascot */}
                            <motion.div 
                                initial={{ y: 15, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                                className="w-24 h-24 mb-4 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-md bg-slate-50"
                            >
                                <img 
                                    src="/Assets/mascot_metricbot.jpg" 
                                    alt="MetricBot" 
                                    className="w-full h-full object-cover object-top"
                                />
                            </motion.div>

                            <h3 className="font-extrabold text-slate-900 text-lg leading-snug mb-2">
                                Berhasil Mengunduh!
                            </h3>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6 max-w-[260px]">
                                Dokumen laporan hasil asesmen <strong className="text-slate-700">Nadine Maulia</strong> berhasil tersimpan ke perangkat Anda.
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                className="w-full py-2.5 px-4 bg-gradient-to-r from-[#4caac4] to-[#257393] hover:from-[#3a8fa7] hover:to-[#1a5a75] text-white text-xs font-extrabold rounded-full shadow-md transition-all cursor-pointer flex items-center justify-center"
                                onClick={() => setShowSuccess(false)}
                            >
                                Oke
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
