import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import { PdfCoverPage, PdfReportPage } from '../../Component/Peserta/Pdf';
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

    const page1Ref = useRef(null);
    const page2Ref = useRef(null);

    useEffect(() => {
        // Beri waktu agar gambar & font termuat terlebih dahulu
        const timer = setTimeout(async () => {
            try {
                // Import html2canvas dan jsPDF secara dinamis
                const html2canvas = (await import('html2canvas')).default;
                const { jsPDF }   = await import('jspdf');

                const canvasOpt = {
                    scale:       2,
                    useCORS:     true,
                    logging:     false,
                    width:       794,   // px = 210mm @96dpi
                    height:      1123,  // px = 297mm @96dpi
                    windowWidth: 794,
                    windowHeight: 1123,
                };

                // Tangkap halaman 1 (Cover)
                const canvas1 = await html2canvas(page1Ref.current, canvasOpt);
                // Tangkap halaman 2 (Laporan)
                const canvas2 = await html2canvas(page2Ref.current, canvasOpt);

                // Buat PDF dengan jsPDF
                const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

                // Halaman 1
                pdf.addImage(canvas1.toDataURL('image/jpeg', 0.97), 'JPEG', 0, 0, 210, 297);
                // Halaman 2
                pdf.addPage();
                pdf.addImage(canvas2.toDataURL('image/jpeg', 0.97), 'JPEG', 0, 0, 210, 297);

                const blob   = pdf.output('blob');
                const blobUrl = URL.createObjectURL(blob);
                setPdfUrl(blobUrl);
                setIsGenerating(false);
            } catch (err) {
                console.error('PDF generation error:', err);
                setErrorMsg('Gagal membuat PDF. Silakan coba lagi.');
                setIsGenerating(false);
            }
        }, 800); // tunggu 800ms agar semua aset termuat

        return () => clearTimeout(timer);
    }, []);

    const handleDownload = () => {
        if (!pdfUrl) return;
        const a = document.createElement('a');
        a.href     = pdfUrl;
        a.download = 'Laporan_Hasil_DISC.pdf';
        a.click();
        setShowSuccess(true);
    };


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
                    <PdfCoverPage userName="NADINE MAULIA" dateStr="09/08/2026" />
                </div>
            </div>
            <div style={{ ...hiddenStyle, top: '-12000px' }}>
                <div ref={page2Ref}>
                    <PdfReportPage
                        userName="NADINE MAULIA"
                        assessmentDate="09 Agustus 2026"
                        discResult={{
                            trait:         'THE INSPIRER (IS)',
                            tagline:       'Influence + Steadiness',
                            quote:         '*Pribadi yang hangat, komunikatif, dan suportif dalam membangun hubungan.*',
                            summary:       'Kamu merupakan pribadi yang mudah bergaul, antusias, dan peduli terhadap hubungan dengan orang lain. Kamu cenderung menciptakan suasana yang nyaman dan positif, serta mempertimbangkan perasaan orang lain dalam berinteraksi.',
                            communication: 'Cenderung terbuka, ramah, dan antusias ketika berkomunikasi dengan orang lain.',
                            d: 20, i: 85, s: 50, c: 13,
                        }}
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

            {/* ── Modal Sukses Download ── */}
            {showSuccess && (
                <div style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 9999,
                    animation: 'hasilpdfFadeIn 0.2s ease',
                }}>
                    <div style={{
                        background: '#ffffff',
                        borderRadius: 18,
                        width: 320,
                        overflow: 'hidden',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
                        animation: 'hasilpdfSlideUp 0.25s ease',
                    }}>
                        {/* Header teal */}
                        <div style={{
                            height: 14,
                            background: 'linear-gradient(90deg, #4caac4 0%, #257393 100%)',
                            borderRadius: '18px 18px 0 0',
                        }} />

                        {/* Body */}
                        <div style={{
                            padding: '28px 32px 26px',
                            textAlign: 'center',
                            fontFamily: "'Inter','Outfit',sans-serif",
                        }}>
                            {/* Centang ikon */}
                            <div style={{
                                width: 56, height: 56, borderRadius: '50%',
                                background: 'linear-gradient(135deg,#4caac4,#257393)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 16px',
                            }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                                    stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>

                            <p style={{
                                fontSize: '1.1rem', fontWeight: 700,
                                color: '#0c233e', margin: '0 0 22px',
                            }}>
                                Berhasil mengunduh PDF!
                            </p>

                            <button
                                type="button"
                                onClick={() => setShowSuccess(false)}
                                style={{
                                    background: 'linear-gradient(135deg,#4caac4 0%,#257393 100%)',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: 999,
                                    padding: '9px 36px',
                                    fontSize: '0.95rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    letterSpacing: '0.02em',
                                    transition: 'opacity 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                            >
                                Oke
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes hasilpdfFadeIn  { from { opacity:0 } to { opacity:1 } }
                @keyframes hasilpdfSlideUp { from { transform:translateY(24px);opacity:0 } to { transform:translateY(0);opacity:1 } }
            `}</style>
        </div>
    );
}
