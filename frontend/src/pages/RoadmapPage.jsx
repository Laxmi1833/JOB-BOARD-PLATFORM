import { motion } from 'framer-motion';
import { FaLock, FaCheckCircle, FaChevronDown, FaCode, FaServer, FaCubes } from 'react-icons/fa';

export default function RoadmapPage() {
    const steps = [
        {
            id: 1,
            title: 'Foundation Architecture',
            status: 'completed',
            timeframe: 'Weeks 1-2',
            description: 'Mastery of distributed systems and scalable infrastructure design necessary for L6+ IC roles.',
            icon: <FaServer />,
            modules: ['System Design Core', 'CAP Theorem Deep Dive', 'Microservices Patterns'] // Added array of modules
        },
        {
            id: 2,
            title: 'Algorithmic Vanguard',
            status: 'active',
            timeframe: 'Weeks 3-5',
            description: 'Advanced data structure optimization targeting specific high-frequency trading firm technicals.',
            icon: <FaCode />,
            modules: ['Dynamic Programming Matrix', 'Graph Theory Applications', 'Low Latency Principles']
        },
        {
            id: 3,
            title: 'Web3 / Cryptography',
            status: 'locked',
            timeframe: 'Weeks 6-8',
            description: 'Deconstruct smart contract security and ZK-rollup fundamentals to access the frontier tech sector.',
            icon: <FaCubes />,
            modules: ['Solidity Architecture', 'Consensus Mechanisms', 'Applied Zero-Knowledge Proofs']
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-6 py-16 relative z-10 w-full min-h-screen">

            {/* Background ambient light */}
            <div className="absolute top-1/2 right-0 w-1/2 h-1/2 bg-royalGold/5 blur-[150px] rounded-full pointer-events-none mix-blend-screen -z-10"></div>

            <div className="mb-20">
                <h1 className="text-5xl md:text-7xl font-black font-heading text-white tracking-tighter mb-4 drop-shadow-xl">
                    THE ASCENSION <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-royalGold to-[#FFE866]">PROTOCOL</span>
                </h1>
                <p className="text-white/40 text-lg uppercase tracking-widest font-bold border-l-2 border-royalGold/50 pl-4 py-2">
                    Structured progression paths designed to elevate your technical authority.
                </p>
            </div>

            <div className="relative border-l-2 border-white/10 ml-6 md:ml-10 space-y-16 pb-10">
                <div className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-gradient-to-b from-royalGold via-royalGold/20 to-transparent"></div>

                {steps.map((step, idx) => (
                    <RoadmapNode key={step.id} step={step} delay={idx * 0.2} />
                ))}
            </div>
        </div>
    );
}

function RoadmapNode({ step, delay }) {
    const isCompleted = step.status === 'completed';
    const isActive = step.status === 'active';
    const isLocked = step.status === 'locked';

    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className={`relative pl-12 md:pl-16 group ${isLocked ? 'opacity-50 hover:opacity-100 transition-opacity' : ''}`}
        >
            {/* Timeline Node */}
            <div className={`absolute -left-[22px] md:-left-[26px] top-6 w-11 h-11 md:w-13 md:h-13 rounded-full border-4 flex items-center justify-center transition-all duration-300 z-10 shadow-lg ${isActive ? 'bg-black border-royalGold shadow-[0_0_20px_rgba(255,215,0,0.6)] animate-pulse-glow' :
                    isCompleted ? 'bg-royalGold/20 border-royalGold text-royalGold' :
                        'bg-[#111] border-white/20 text-white/30 group-hover:bg-white/5'
                }`}>
                {isActive && <div className="w-4 h-4 rounded-full bg-royalGold shadow-[0_0_15px_rgba(255,215,0,1)]"></div>}
                {isCompleted && <FaCheckCircle className="text-xl" />}
                {isLocked && <FaLock className="text-sm" />}
            </div>

            <div className={`glass-card rounded-2xl p-8 border hover:-translate-y-1 transition-all duration-500 shadow-xl overflow-hidden relative ${isActive ? 'border-royalGold/50 bg-gradient-to-br from-[rgba(255,215,0,0.05)] to-transparent' :
                    'border-white/5 group-hover:border-white/20'
                }`}>
                {/* Glow effect for active step */}
                {isActive && <div className="absolute -top-10 -right-10 w-32 h-32 bg-royalGold/20 blur-[40px] rounded-full pointer-events-none mix-blend-screen"></div>}

                <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-6 relative z-10">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg flex items-center justify-center text-2xl shadow-inner ${isActive || isCompleted ? 'bg-royalGold/10 text-royalGold border border-royalGold/30' : 'bg-black/50 text-white/30 border border-white/10'}`}>
                            {step.icon}
                        </div>
                        <div>
                            <span className={`text-[10px] font-black tracking-[0.2em] uppercase mb-1 block ${isActive ? 'text-royalGold' : 'text-white/40'}`}>
                                {step.timeframe} • Phase {step.id}
                            </span>
                            <h3 className={`text-2xl lg:text-3xl font-black font-heading tracking-tight ${isActive || isCompleted ? 'text-white' : 'text-white/60'}`}>{step.title}</h3>
                        </div>
                    </div>

                    <span className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded border ${isActive ? 'bg-royalGold/20 text-royalGold border-royalGold/50 shadow-[0_0_15px_rgba(255,215,0,0.2)]' :
                            isCompleted ? 'bg-white/5 text-white/60 border-white/10' :
                                'bg-black/50 text-white/30 border-white/5'
                        }`}>
                        {step.status}
                    </span>
                </div>

                <p className={`text-base leading-relaxed ${isActive ? 'text-white/80' : 'text-white/50'} relative z-10 font-medium`}>
                    {step.description}
                </p>

                {isActive && (
                    <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                        <h4 className="text-xs uppercase tracking-[0.2em] font-black text-white/40 mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
                            <FaCubes className="text-royalGold" /> Active Directives
                        </h4>
                        <div className="flex flex-col gap-3">
                            {step.modules.map((m, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-black/40 border border-white/5 hover:border-royalGold/30 transition-colors group/mod cursor-pointer">
                                    <span className="text-sm font-bold text-white/70 group-hover/mod:text-white transition-colors">{m}</span>
                                    <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover/mod:bg-royalGold group-hover/mod:text-black group-hover/mod:border-royalGold transition-all">
                                        <FaChevronDown className="text-xs transform -rotate-90 group-hover/mod:rotate-0 transition-transform" />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button className="w-full btn-gold py-4 text-sm mt-6 shadow-[0_10px_20px_rgba(255,215,0,0.15)] flex items-center justify-center gap-2">
                            Execute Directives <FaChevronDown className="-rotate-90" />
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
