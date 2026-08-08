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
        <section className="w-full disc-details-card-bg rounded-[28px] md:rounded-[36px] p-6 md:p-10 my-8 shadow-sm">
           

            {/* 2x2 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto">
                {discTraits.map((item, index) => (
                    <div
                        key={index}
                        className="disc-trait-card border border-white/80 rounded-2xl p-4 md:p-5 flex items-center gap-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg shadow-md"
                    >
                        {/* Blue Circle Badge */}
                        <div className="w-12 h-12 rounded-full bg-[#2B7FA6] text-white font-extrabold text-xl flex items-center justify-center shrink-0 shadow-md">
                            {item.letter}
                        </div>

                        {/* Title & Description */}
                        <div>
                            <h3 className="disc-trait-title">
                                {item.title}
                            </h3>
                            <p className="text-[10px] md:text-xs text-[#183458]/90 font-medium mt-1">
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
