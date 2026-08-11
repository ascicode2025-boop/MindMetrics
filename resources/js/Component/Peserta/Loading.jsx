import React from 'react';
import '../../../css/Peserta/Loading.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.65" />
        </svg>
    );
}

export default function Loading({ text = "AI sedang berpikir.." }) {
    return (
        <div className="loading-page">
            {/* Top Right White Ambient Glow Circle */}
            <div className="loading-bg-glow" />

            {/* Floating Stars */}
            <div className="loading-star-wrapper star-anim-1" style={{ top: '120px', right: '36%', width: '30px', height: '30px' }}>
                <StarShape color="#FACC15" />
            </div>
            <div className="loading-star-wrapper star-anim-2" style={{ top: '160px', right: '25%', width: '28px', height: '28px' }}>
                <StarShape color="#4ADE80" />
            </div>
            <div className="loading-star-wrapper star-anim-3" style={{ top: '110px', right: '14%', width: '32px', height: '32px' }}>
                <StarShape color="#38BDF8" />
            </div>
            <div className="loading-star-wrapper star-anim-1" style={{ top: '140px', right: '6%', width: '28px', height: '28px' }}>
                <StarShape color="#F87171" />
            </div>

            {/* Top Logo Container */}
            <div className="loading-logo-container">
                <img src="/Assets/LOGO.png" alt="Mind Metrics Logo" className="loading-logo-img" />
                <span className="loading-logo-text">Mind Metrics</span>
            </div>

            {/* Center AI Thinking Loader */}
            <div className="loading-center-container">
                <div className="loading-blobs-wrapper">
                    <div className="blob-yellow" />
                    <div className="blob-green" />
                    <div className="blob-blue" />
                </div>
                <h2 className="loading-text">{text}</h2>
            </div>
        </div>
    );
}
