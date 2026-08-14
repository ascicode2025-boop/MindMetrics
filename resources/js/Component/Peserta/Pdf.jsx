import React from 'react';

/* ══════════════════════════════════════════════════════════════
   Ukuran A4 dalam pixel pada 96dpi:
   Lebar  : 794px  (= 210mm)
   Tinggi : 1123px (= 297mm)
   Semua unit px agar html2canvas menangkap dengan konsisten
═══════════════════════════════════════════════════════════════ */

const W  = 794;   // px  = 210mm
const H  = 1123;  // px  = 297mm
const F  = 'Arial, Helvetica, sans-serif';

/* ─── Pie Chart ──────────────────────────────────────────────── */
function PieChart({ d = 20, i = 85, s = 50, c = 13 }) {
    const total  = d + i + s + c;
    const slices = [
        { v: d, color: '#d94335' },
        { v: i, color: '#f5cb42' },
        { v: s, color: '#5cae76' },
        { v: c, color: '#468fb7' },
    ];
    let cum = 0;
    const paths = slices.map((sl, idx) => {
        const start = cum;
        cum += sl.v / total;
        const [sx, sy] = [Math.cos(2 * Math.PI * start), Math.sin(2 * Math.PI * start)];
        const [ex, ey] = [Math.cos(2 * Math.PI * cum),   Math.sin(2 * Math.PI * cum)];
        const large    = (sl.v / total) > 0.5 ? 1 : 0;
        return <path key={idx} d={`M0 0 L${sx} ${sy} A1 1 0 ${large} 1 ${ex} ${ey} Z`} fill={sl.color} />;
    });
    return (
        <svg viewBox="-1 -1 2 2"
            style={{ width: 118, height: 118, transform: 'rotate(-90deg)', display: 'block', flexShrink: 0 }}>
            {paths}
        </svg>
    );
}

/* ─── 3D Sphere ──────────────────────────────────────────────── */
function Sphere({ light, mid, dark }) {
    return (
        <div style={{
            width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
            background: `radial-gradient(circle at 35% 35%, ${light} 0%, ${mid} 55%, ${dark} 100%)`,
            boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.2)',
        }} />
    );
}

/* ─── Bar Row ────────────────────────────────────────────────── */
function BarRow({ light, mid, dark, label, value }) {
    return (
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, width:148, flexShrink:0 }}>
                <Sphere light={light} mid={mid} dark={dark} />
                <span style={{ fontSize:12, fontWeight:700, color:'#0c233e', fontFamily:F }}>{label}</span>
            </div>
            <div style={{ flex:1, height:16, background:'#ffffff', border:'1.5px solid #4caac4', borderRadius:999, padding:2, overflow:'hidden', boxSizing:'border-box' }}>
                <div style={{ height:'100%', width:`${value}%`, background:'linear-gradient(90deg,#4caac4 0%,#257393 100%)', borderRadius:999 }} />
            </div>
            <span style={{ fontSize:12, fontWeight:800, color:'#0c233e', width:34, textAlign:'right', fontFamily:F }}>{value}%</span>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   HALAMAN 1 — COVER
═══════════════════════════════════════════════════════════════ */
export function PdfCoverPage({ userName = 'NADINE MAULIA', dateStr = '09/08/2026' }) {
    return (
        <div style={{
            width: W, height: H,
            background: '#ffffff',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'flex-start',
            paddingTop: 220, textAlign: 'center',
            boxSizing: 'border-box',
            fontFamily: F,
        }}>
            {/* Glow — kiri atas hijau */}
            <div style={{ position:'absolute', top:-40, left:-40, width:240, height:210,
                borderRadius:'50%', background:'radial-gradient(circle,rgba(134,239,172,0.75) 0%,rgba(134,239,172,0) 70%)',
                filter:'blur(32px)', pointerEvents:'none' }} />
            {/* Glow — kanan atas merah */}
            <div style={{ position:'absolute', top:-40, right:-40, width:230, height:200,
                borderRadius:'50%', background:'radial-gradient(circle,rgba(248,113,113,0.7) 0%,rgba(248,113,113,0) 70%)',
                filter:'blur(32px)', pointerEvents:'none' }} />
            {/* Glow — kiri bawah oranye */}
            <div style={{ position:'absolute', bottom:-40, left:-30, width:240, height:210,
                borderRadius:'50%', background:'radial-gradient(circle,rgba(255,145,80,0.65) 0%,rgba(255,145,80,0) 70%)',
                filter:'blur(34px)', pointerEvents:'none' }} />
            {/* Glow — kanan bawah biru */}
            <div style={{ position:'absolute', bottom:-40, right:-30, width:230, height:200,
                borderRadius:'50%', background:'radial-gradient(circle,rgba(125,211,252,0.65) 0%,rgba(125,211,252,0) 70%)',
                filter:'blur(32px)', pointerEvents:'none' }} />

            {/* Logo */}
            <img src="/Assets/LOGO.png" alt="Logo"
                style={{ width:155, height:'auto', objectFit:'contain', marginBottom:32, position:'relative', zIndex:2 }} />

            {/* Titles */}
            <div style={{ position:'relative', zIndex:2 }}>
                <div style={{ fontSize:28, fontWeight:800, color:'#0c233e', letterSpacing:'0.04em', marginBottom:6 }}>
                    HASIL TES DISC
                </div>
                <div style={{ fontSize:17, fontWeight:600, color:'#183458', marginBottom:60 }}>
                    By Mind Metrics
                </div>
                <div style={{ fontSize:40, fontWeight:900, color:'#0c233e', letterSpacing:'0.05em', textTransform:'uppercase', marginBottom:14 }}>
                    {userName}
                </div>
                <div style={{ fontSize:20, fontWeight:600, color:'#183458' }}>
                    {dateStr}
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   HALAMAN 2 — LAPORAN HASIL
═══════════════════════════════════════════════════════════════ */
export function PdfReportPage({
    userName       = 'NADINE MAULIA',
    assessmentDate = '09 Agustus 2026',
    discResult = {
        trait:         'THE INSPIRER (IS)',
        tagline:       'Influence + Steadiness',
        quote:         '*Pribadi yang hangat, komunikatif, dan suportif dalam membangun hubungan.*',
        summary:       'Kamu merupakan pribadi yang mudah bergaul, antusias, dan peduli terhadap hubungan dengan orang lain. Kamu cenderung menciptakan suasana yang nyaman dan positif, serta mempertimbangkan perasaan orang lain dalam berinteraksi.',
        communication: 'Cenderung terbuka, ramah, dan antusias ketika berkomunikasi dengan orang lain.',
        d: 20, i: 85, s: 50, c: 13,
    },
}) {
    const karakter = [
        { name: 'Komunikatif', desc: 'Mudah membangun hubungan dengan orang lain.' },
        { name: 'Suportif',    desc: 'Senang membantu dan memberikan dukungan.'    },
        { name: 'Optimis',     desc: 'Cenderung melihat sisi positif dalam situasi.' },
        { name: 'Harmonis',    desc: 'Mengutamakan hubungan yang nyaman dan positif.' },
    ];

    const displayName = userName.split(' ')
        .map(w => w[0] + w.slice(1).toLowerCase()).join(' ');

    return (
        <div style={{
            width: W, height: H,
            background: '#ffffff',
            overflow: 'hidden',
            position: 'relative',
            padding: '42px 52px 36px',
            boxSizing: 'border-box',
            fontFamily: F,
            display: 'flex', flexDirection: 'column',
        }}>
            {/* Glow bawah kiri */}
            <div style={{ position:'absolute', bottom:-30, left:-20, width:200, height:180,
                borderRadius:'50%', background:'radial-gradient(circle,rgba(255,145,80,0.5) 0%,rgba(255,145,80,0) 70%)',
                filter:'blur(26px)', pointerEvents:'none', zIndex:0 }} />
            {/* Glow bawah kanan */}
            <div style={{ position:'absolute', bottom:-30, right:-20, width:200, height:180,
                borderRadius:'50%', background:'radial-gradient(circle,rgba(125,211,252,0.5) 0%,rgba(125,211,252,0) 70%)',
                filter:'blur(26px)', pointerEvents:'none', zIndex:0 }} />

            {/* Logo */}
            <div style={{ marginBottom:12, position:'relative', zIndex:1 }}>
                <img src="/Assets/LOGO.png" alt="Logo" style={{ height:40, width:'auto', objectFit:'contain' }} />
            </div>

            {/* ── Hero Card ── */}
            <div style={{
                border:'1.5px solid #b9e9f2', borderRadius:14,
                marginBottom:14, background:'#ffffff',
                overflow:'hidden', position:'relative', zIndex:1,
            }}>
                {/* Baris atas: Nama & Tanggal — full width agar tidak wrap */}
                <div style={{
                    display:'flex', justifyContent:'space-between', alignItems:'center',
                    padding:'9px 18px', borderBottom:'1px solid #e4f6fb',
                    fontSize:11.5, color:'#183458', whiteSpace:'nowrap',
                }}>
                    <span>Nama: <strong style={{ color:'#0c233e' }}>{displayName}</strong></span>
                    <span>Tanggal Assesment: <strong style={{ color:'#0c233e' }}>{assessmentDate}</strong></span>
                </div>

                {/* Baris bawah: 3 kolom */}
                <div style={{ display:'flex', alignItems:'stretch' }}>
                    {/* Kiri: Pie + legend */}
                    <div style={{
                        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                        padding:'14px 22px', borderRight:'1px solid #e4f6fb', flexShrink:0,
                    }}>
                        <PieChart d={discResult.d} i={discResult.i} s={discResult.s} c={discResult.c} />
                        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'4px 8px', marginTop:10, fontSize:10.5, fontWeight:700, color:'#0c233e' }}>
                            {[['#d94335','D',discResult.d],['#f5cb42','I',discResult.i],['#5cae76','S',discResult.s],['#468fb7','C',discResult.c]].map(([col,ltr,val])=>(
                                <span key={ltr} style={{ display:'inline-flex', alignItems:'center', gap:4, whiteSpace:'nowrap' }}>
                                    <span style={{ width:8, height:8, borderRadius:'50%', background:col, display:'inline-block', flexShrink:0 }} />
                                    {ltr} {val}%
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Tengah: Trait */}
                    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'12px 16px', textAlign:'center' }}>
                        <div style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', color:'#183458', marginBottom:4, letterSpacing:'0.05em', lineHeight:1.2 }}>HASIL PROFIL</div>
                        <div style={{ fontSize:20, fontWeight:900, color:'#0c233e', marginBottom:6, lineHeight:1.25, letterSpacing:'-0.01em' }}>{discResult.trait}</div>
                        <div style={{ background:'#257393', color:'#ffffff', fontSize:11, fontWeight:700, padding:'4px 18px', borderRadius:999, whiteSpace:'nowrap', display:'inline-block', lineHeight:1.3 }}>
                            {discResult.tagline}
                        </div>
                    </div>

                    {/* Kanan: Quote */}
                    <div style={{
                        width:155, flexShrink:0, display:'flex', alignItems:'center',
                        borderLeft:'1px solid #e4f6fb', padding:'14px 14px', background:'#f5fcff',
                    }}>
                        <div style={{ fontSize:11, fontStyle:'italic', fontWeight:600, color:'#183458', lineHeight:1.55 }}>
                            {discResult.quote}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Ringkasan Kepribadian ── */}
            <div style={{
                border:'1px solid #dde8ee', borderLeft:'4px solid #3ca2b9', borderRadius:10,
                padding:'10px 14px', marginBottom:12, background:'#ffffff', position:'relative', zIndex:1,
            }}>
                <div style={{ fontSize:13.5, fontWeight:800, color:'#0c233e', marginBottom:6 }}>Ringkasan Kepribadian</div>
                <div style={{ height:1, background:'#dde8ee', marginBottom:8 }} />
                <div style={{ fontSize:11.5, fontWeight:400, color:'#183458', lineHeight:1.55 }}>{discResult.summary}</div>
            </div>

            {/* ── KARAKTER UTAMA ── */}
            <div style={{ marginBottom:12, position:'relative', zIndex:1 }}>
                <div style={{ fontSize:14.5, fontWeight:900, color:'#0c233e', textTransform:'uppercase', marginBottom:9 }}>KARAKTER UTAMA</div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:9 }}>
                    {(discResult.strengths && discResult.strengths.length > 0
                        ? discResult.strengths.slice(0, 4).map(s => ({ name: s.title, desc: s.desc }))
                        : karakter
                    ).map(k => (
                        <div key={k.name} style={{
                            border:'1px solid #dde8ee', borderLeft:'4px solid #3ca2b9',
                            borderRadius:9, padding:'9px 11px', background:'#ffffff',
                        }}>
                            <div style={{ fontSize:12, fontWeight:800, color:'#0c233e', marginBottom:4 }}>{k.name}</div>
                            <div style={{ fontSize:10.5, fontWeight:400, color:'#183458', lineHeight:1.4 }}>{k.desc}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Gaya Komunikasi ── */}
            <div style={{
                border:'1px solid #dde8ee', borderLeft:'4px solid #3ca2b9', borderRadius:10,
                padding:'10px 14px', marginBottom:14, background:'#ffffff', position:'relative', zIndex:1,
            }}>
                <div style={{ fontSize:13.5, fontWeight:800, color:'#0c233e', marginBottom:6 }}>Gaya Komunikasi</div>
                <div style={{ height:1, background:'#dde8ee', marginBottom:8 }} />
                <div style={{ fontSize:11.5, color:'#257393', fontWeight:700, marginBottom:5 }}>💬 {discResult.tagline || 'Hangat & Persuasif'}</div>
                <div style={{ fontSize:11.5, fontWeight:400, color:'#183458', lineHeight:1.45 }}>{discResult.communication}</div>
            </div>

            {/* ── Bottom Grid ── */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:12, position:'relative', zIndex:1 }}>
                {/* Hal yang Perlu Diperhatikan */}
                <div style={{
                    border:'1px solid #dde8ee', borderLeft:'4px solid #3ca2b9',
                    borderRadius:10, padding:'10px 14px', background:'#ffffff',
                }}>
                    <div style={{ fontSize:13.5, fontWeight:800, color:'#0c233e', marginBottom:6 }}>Hal yang Perlu Diperhatikan</div>
                    <div style={{ height:1, background:'#dde8ee', marginBottom:8 }} />
                    {(discResult.watchouts && discResult.watchouts.length > 0
                        ? discResult.watchouts.slice(0, 3)
                        : [
                            'Terlalu mempertimbangkan pendapat orang lain.',
                            'Cenderung menghindari konflik.',
                            'Perlu tetap fokus pada tujuan saat mengambil keputusan.',
                        ]
                    ).map((t, idx) => (
                        <div key={idx} style={{ display:'flex', alignItems:'flex-start', gap:7, fontSize:11, color:'#183458', lineHeight:1.45, marginBottom:8 }}>
                            <span style={{ flexShrink:0 }}>⚠️</span>
                            <span>{t}</span>
                        </div>
                    ))}
                </div>

                {/* DISC Bar Chart */}
                <div style={{
                    border:'1px solid #dde8ee', borderRadius:10,
                    padding:'12px 14px', background:'#ffffff',
                }}>
                    <BarRow light="#f87171" mid="#d94335" dark="#991b1b" label="Dominance"         value={discResult.d} />
                    <BarRow light="#fef08a" mid="#f5cb42" dark="#b45309" label="Influence"          value={discResult.i} />
                    <BarRow light="#86efac" mid="#5cae76" dark="#14532d" label="Steadiness"         value={discResult.s} />
                    <BarRow light="#7dd3fc" mid="#468fb7" dark="#1e3a8a" label="Conscientiousness"  value={discResult.c} />
                </div>
            </div>
        </div>
    );
}

/* Default export — dua halaman sekaligus */
export default function Pdf(props) {
    return (
        <div style={{ fontFamily: F }}>
            <PdfCoverPage userName={props.userName} dateStr={props.dateStr} />
            <PdfReportPage userName={props.userName} assessmentDate={props.assessmentDate} discResult={props.discResult} />
        </div>
    );
}
