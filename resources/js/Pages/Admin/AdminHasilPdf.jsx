import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminLayout from '../../Component/Admin/AdminLayout';
import { PdfCoverPage, PdfReportPage } from '../../Component/Peserta/Pdf';
import { adminApi } from '../../services/api';
import '../../../css/Admin/AdminHasilPdf.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={color} opacity="0.65" />
        </svg>
    );
}

export default function AdminHasilPdf({ pageData = {}, onNavigate }) {
    const queryParams = useMemo(() => new URLSearchParams(window.location.search), []);
    const fallbackUserId = queryParams.get('userId');
    const fallbackResultId = queryParams.get('resultId');
    const fallbackName = queryParams.get('name') || 'PESERTA';

    const participant = useMemo(() => {
        return pageData.participant || {
            id: fallbackUserId ? parseInt(fallbackUserId, 10) : null,
            result_id: fallbackResultId ? parseInt(fallbackResultId, 10) : null,
            name: fallbackName,
            date: '09/08/2026',
            profile: ['I', 'S'],
            status: 'Selesai Tes'
        };
    }, [pageData.participant, fallbackUserId, fallbackResultId, fallbackName]);

    const [discResult, setDiscResult]     = useState(null);
    const [pdfUrl, setPdfUrl]             = useState(null);
    const [isGenerating, setIsGenerating] = useState(true);
    const [errorMsg, setErrorMsg]         = useState(null);
    const [showSuccess, setShowSuccess]   = useState(false);

    const page1Ref = useRef(null);
    const page2Ref = useRef(null);

    // Fetch real DISC result from backend API for this participant
    useEffect(() => {
        if (!participant?.id) {
            return;
        }

        const params = participant.result_id ? { result_id: participant.result_id } : {};
        adminApi.getParticipantResult(participant.id, params)
            .then(res => {
                if (res.data?.result) {
                    setDiscResult(res.data.result);
                }
            })
            .catch(err => {
                console.error('Failed to fetch participant result:', err);
            });
    }, [participant?.id, participant?.result_id]);

    // Memorize discResultData to prevent new object references on every render
    const discResultData = useMemo(() => {
        if (discResult) {
            return {
                trait:         `${discResult.profile_name || 'DISC Profile'} (${discResult.dominant_profile})`,
                tagline:       discResult.profile_tagline || 'Asesmen Kepribadian DISC',
                quote:         discResult.profile_quote ? `*${discResult.profile_quote}*` : '',
                summary:       discResult.ai_about?.split(/\n+/)[0] || '',
                communication: discResult.ai_communication || '',
                d: Math.round(discResult.percent_d ?? 0),
                i: Math.round(discResult.percent_i ?? 0),
                s: Math.round(discResult.percent_s ?? 0),
                c: Math.round(discResult.percent_c ?? 0),
            };
        }
        return {
            trait:         `${participant.profile_name || 'DISC Profile'} (${Array.isArray(participant.profile) ? participant.profile.join('') : (participant.profile || 'IS')})`,
            tagline:       'Asesmen Kepribadian DISC',
            quote:         '*Pribadi yang berdedikasi dan berorientasi pada pengembangan diri.*',
            summary:       'Peserta telah menyelesaikan tes asesmen DISC secara lengkap.',
            communication: 'Dapat menyesuaikan gaya komunikasi sesuai lingkungan.',
            d: Math.round(participant.percent_d ?? 25),
            i: Math.round(participant.percent_i ?? 25),
            s: Math.round(participant.percent_s ?? 25),
            c: Math.round(participant.percent_c ?? 25),
        };
    }, [discResult, participant?.profile, participant?.profile_name, participant?.percent_d, participant?.percent_i, participant?.percent_s, participant?.percent_c]);

    // Generate PDF once discResultData is ready
    useEffect(() => {
        let isMounted = true;

        const timer = setTimeout(async () => {
            try {
                const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
                    import('html2canvas'),
                    import('jspdf')
                ]);

                if (!isMounted || !page1Ref.current || !page2Ref.current) return;

                const canvasOpt = {
                    scale:       1.5,
                    useCORS:     true,
                    logging:     false,
                    width:       794,
                    height:      1123,
                    windowWidth: 794,
                    windowHeight: 1123,
                    backgroundColor: '#ffffff',
                };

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

                setPdfUrl(prevUrl => {
                    if (prevUrl) URL.revokeObjectURL(prevUrl);
                    return blobUrl;
                });
                setIsGenerating(false);
            } catch (err) {
                console.error('PDF generation error:', err);
                if (isMounted) {
                    setErrorMsg('Gagal membuat PDF. Silakan coba lagi.');
                    setIsGenerating(false);
                }
            }
        }, 250);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [discResultData]);

    const handleDownload = () => {
        if (!pdfUrl) return;
        const a = document.createElement('a');
        a.href     = pdfUrl;
        a.download = `Laporan_DISC_${(participant.name || 'Peserta').replace(/\s+/g, '_')}.pdf`;
        a.click();
        setShowSuccess(true);
    };

    const handleBack = () => {
        if (onNavigate) {
            onNavigate('/admin/peserta', { tab: 'peserta' });
        }
    };

    const hiddenStyle = {
        position:   'fixed',
        top:        '-9999px',
        left:       '0px',
        width:      '794px',
        zIndex:     -999,
        pointerEvents: 'none',
    };

    const userNameUpper = (participant.name || 'PESERTA').toUpperCase();
    const dateStrFormatted = discResult?.completed_at_full || participant.date || '09 Agustus 2026';

    return (
        <AdminLayout currentPath="/admin/peserta" activeTab="peserta" onNavigate={onNavigate}>
            <div className="admin-hasilpdf-wrapper">

                {/* Off-screen render targets MUST BE UNCONDITIONAL so DOM refs are always attached */}
                <div style={hiddenStyle}>
                    <div ref={page1Ref}>
                        <PdfCoverPage userName={userNameUpper} dateStr={participant.date || '09/08/2026'} />
                    </div>
                </div>

                <div style={{ ...hiddenStyle, top: '-12000px' }}>
                    <div ref={page2Ref}>
                        <PdfReportPage
                            userName={userNameUpper}
                            assessmentDate={dateStrFormatted}
                            discResult={discResultData}
                        />
                    </div>
                </div>

                {/* Decorative Background Stars */}
                <div className="admin-bg-star star-pos-1 star-anim-1">
                    <StarShape color="#FACC15" />
                </div>
                <div className="admin-bg-star star-pos-2 star-anim-2">
                    <StarShape color="#4ADE80" />
                </div>
                <div className="admin-bg-star star-pos-3 star-anim-3">
                    <StarShape color="#38BDF8" />
                </div>

                {/* Top Action & Navigation Bar */}
                <div className="admin-hasilpdf-nav-bar">
                    <button type="button" className="admin-back-btn" onClick={handleBack}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                        <span>Kembali ke Daftar Peserta</span>
                    </button>

                    <button
                        type="button"
                        className="admin-download-btn"
                        onClick={handleDownload}
                        disabled={isGenerating || !pdfUrl}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>{isGenerating ? 'Menyiapkan...' : 'Unduh PDF'}</span>
                    </button>
                </div>

                {/* Header Info */}
                <div className="admin-hasilpdf-header">
                    <div className="admin-peserta-title-container">
                        <div className="admin-title-dash" />
                        <h1 className="admin-peserta-title">Hasil Asesmen DISC</h1>
                    </div>
                    <p className="admin-peserta-subtitle">
                        Laporan resmi hasil asesmen peserta <strong>{participant.name}</strong> ({dateStrFormatted}).
                    </p>
                </div>

                {/* PDF Viewer Card */}
                <div className="admin-hasilpdf-viewer-card">
                    {isGenerating && (
                        <div className="admin-hasilpdf-loading-box">
                            <div className="admin-hasilpdf-spinner" />
                            <span>Menyiapkan Laporan PDF Asli Peserta...</span>
                        </div>
                    )}
                    {errorMsg && (
                        <div className="admin-hasilpdf-loading-box">
                            <span style={{ color: '#e55' }}>{errorMsg}</span>
                        </div>
                    )}
                    {!isGenerating && !errorMsg && pdfUrl && (
                        <iframe
                            src={`${pdfUrl}#toolbar=1&view=FitH`}
                            title={`Laporan DISC - ${participant.name}`}
                            className="admin-hasilpdf-iframe"
                        />
                    )}
                </div>

                {/* Alert Notification Toast */}
                <AnimatePresence>
                    {showSuccess && (
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            onAnimationComplete={() => setTimeout(() => setShowSuccess(false), 3000)}
                            className="fixed bottom-6 right-6 bg-[#132D46] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 z-50 border border-cyan-500/30"
                        >
                            <span className="text-xl">✅</span>
                            <div>
                                <h4 className="font-bold text-sm text-cyan-300">Berhasil Mengunduh!</h4>
                                <p className="text-xs text-slate-300">File PDF laporan resmi telah tersimpan.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </AdminLayout>
    );
}
