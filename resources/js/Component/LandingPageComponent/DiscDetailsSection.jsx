import React from 'react';

const discTraits = [
    {
        letter: 'D',
        title: 'Dominance',
        description: 'Tegas & berorientasi pada hasil',
    },
    {
        letter: 'I',
        title: 'Influence',
        description: 'Komunikatif & persuasif',
    },
    {
        letter: 'S',
        title: 'Steadiness',
        description: 'Tenang & suportif',
    },
    {
        letter: 'C',
        title: 'Conscientiousness',
        description: 'Teliti & sistematis',
    },
];

export default function DiscDetailsSection() {
    return (
        <section className="w-full disc-details-card-bg rounded-[22px] md:rounded-[30px] p-4 sm:p-5 md:p-7 my-4 sm:my-6 shadow-xs">
            {/* 2x2 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4 max-w-3xl mx-auto">
                {discTraits.map((item, index) => (
                    <div
                        key={index}
                        className="disc-trait-card border border-white/90 rounded-xl p-3.5 md:p-4 flex items-center gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg shadow-md group cursor-pointer"
                    >
                        {/* Blue Circle Badge */}
                        <div className="w-10 h-10 rounded-full bg-[#2B7FA6] text-white font-extrabold text-lg flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                            {item.letter}
                        </div>

                        {/* Title & Description */}
                        <div>
                            <h3 className="disc-trait-title group-hover:text-[#2B7FA6] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-[11px] md:text-xs text-[#183458]/90 font-medium mt-0.5">
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
