import React from 'react';
import { motion } from 'framer-motion';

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

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.92 },
    visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { duration: 0.55, type: "spring", stiffness: 120, damping: 14 }
    },
};

export default function DiscDetailsSection() {
    return (
        <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full disc-details-card-bg rounded-[22px] md:rounded-[30px] p-4 sm:p-5 md:p-7 my-4 sm:my-6 shadow-xs"
        >
            {/* 2x2 Cards Grid */}
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4 max-w-3xl mx-auto"
            >
                {discTraits.map((item, index) => {
                    const traitClass = `trait-${item.letter.toLowerCase()}`;
                    return (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -6, scale: 1.025 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ type: "spring", stiffness: 350, damping: 20 }}
                            className={`disc-trait-card ${traitClass} border border-white/90 rounded-xl p-3.5 md:p-4 flex items-center gap-3.5 shadow-md group cursor-pointer`}
                        >
                            {/* Blue Circle Badge */}
                            <motion.div 
                                whileHover={{ scale: 1.18, rotate: [0, -10, 10, 0] }}
                                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                className="w-10 h-10 rounded-full bg-[#2B7FA6] text-white font-extrabold text-lg flex items-center justify-center shrink-0 shadow-md group-hover:bg-[#226788] transition-colors"
                            >
                                {item.letter}
                            </motion.div>

                            {/* Title & Description */}
                            <div>
                                <h3 className="disc-trait-title group-hover:text-[#2B7FA6] transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-[11px] md:text-xs text-[#183458]/90 font-medium mt-0.5">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </motion.section>
    );
}
