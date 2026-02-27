import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUpload, FaCheckCircle, FaTimesCircle, FaFileAlt, FaCrosshairs } from 'react-icons/fa';

export default function ATSCheckerPage() {
    const [isUploading, setIsUploading] = useState(false);
    const [isScanned, setIsScanned] = useState(false);
    const score = 86;

    const handleUpload = () => {
        setIsUploading(true);
        setTimeout(() => {
            setIsUploading(false);
            setIsScanned(true);
        }, 2800);
    };

    return (
        <div className="max-w-6xl mx-auto px-6 py-16 relative z-10 w-full min-h-[90vh]">

            <div className="text-center mb-16 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-royalGold/10 blur-[60px] rounded-full pointer-events-none"></div>
                <h1 className="text-5xl md:text-7xl font-black font-heading text-white mb-6 tracking-tighter relative z-10 drop-shadow-2xl">
                    ATS <span className="text-transparent bg-clip-text bg-gradient-to-r from-royalGold to-[#FFE866]">ANALYZER</span>
                </h1>
                <p className="text-white/40 text-lg uppercase tracking-widest font-bold max-w-2xl mx-auto relative z-10">
                    Upload your documentation. Let the empire algorithms deconstruct and validate your worth.
                </p>
            </div>

            {!isScanned ? (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="glass-card rounded-3xl p-16 border border-white/10 hover:border-royalGold/50 transition-all duration-500 flex flex-col items-center justify-center min-h-[500px] cursor-pointer group shadow-2xl relative overflow-hidden"
                    onClick={!isUploading ? handleUpload : undefined}
                >
                    {/* Animated corner accents */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-royalGold/50 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 duration-500 rounded-tl-lg"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-royalGold/50 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 translate-y-4 group-hover:-translate-x-6 group-hover:translate-y-6 duration-500 rounded-tr-lg"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-royalGold/50 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 -translate-y-4 group-hover:translate-x-6 group-hover:-translate-y-6 duration-500 rounded-bl-lg"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-royalGold/50 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 -translate-y-4 group-hover:-translate-x-6 group-hover:-translate-y-6 duration-500 rounded-br-lg"></div>

                    {isUploading ? (
                        <div className="flex flex-col items-center z-10">
                            <motion.div
                                animate={{
                                    rotate: 360,
                                    scale: [1, 1.1, 1],
                                    filter: ["drop-shadow(0 0 10px rgba(255,215,0,0.2))", "drop-shadow(0 0 30px rgba(255,215,0,0.8))", "drop-shadow(0 0 10px rgba(255,215,0,0.2))"]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-32 h-32 mb-10 relative flex items-center justify-center"
                            >
                                {/* Advanced Scanner Ring */}
                                <div className="absolute inset-0 rounded-full border border-royalGold/20"></div>
                                <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-royalGold animate-spin shadow-[0_0_15px_rgba(255,215,0,0.5)]"></div>

                                <FaCrosshairs className="text-5xl text-royalGold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </motion.div>

                            <h3 className="text-3xl font-black font-heading text-white mb-3 tracking-tight">Extracting Data Matrix...</h3>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-royalGold rounded-full animate-ping"></div>
                                <p className="text-royalGold text-xs uppercase tracking-[0.3em] font-bold">Connecting to Oracle Engine</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-center z-10">
                            <div className="w-28 h-28 rounded-full bg-black/60 border border-white/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 group-hover:border-royalGold shadow-inner group-hover:shadow-[0_0_30px_rgba(255,215,0,0.2)]">
                                <FaUpload className="text-4xl text-white/30 group-hover:text-royalGold transition-colors duration-500" />
                            </div>
                            <h3 className="text-4xl font-black text-white mb-4 font-heading tracking-tight drop-shadow-md">Engage Upload Protocol</h3>
                            <p className="text-white/40 mb-10 text-sm uppercase tracking-widest font-bold">Accepts PDF, DOCX (Max 10MB capacity)</p>
                            <button className="btn-dark px-12 py-4 text-base tracking-widest uppercase border-white/20">Browse Secure Drive</button>
                        </div>
                    )}
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8"
                >
                    {/* Main Score Readout - Spans 5 cols */}
                    <div className="md:col-span-5 glass-card rounded-3xl p-10 gold-glow-border flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-b from-royalGold/10 to-transparent pointer-events-none mix-blend-screen opacity-50"></div>

                        <h3 className="text-2xl font-black font-heading mb-10 text-white tracking-tight relative z-10 w-full border-b border-white/10 pb-6">Final Assessment Index</h3>

                        <div className="relative w-64 h-64 flex items-center justify-center mb-10 z-10">
                            {/* Decorative background radar circles */}
                            <div className="absolute inset-0 rounded-full border border-white/5 scale-75"></div>
                            <div className="absolute inset-0 rounded-full border border-white/5 scale-110"></div>

                            <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_20px_rgba(255,215,0,0.4)]">
                                <circle cx="128" cy="128" r="110" className="stroke-black/80 stroke-[16] fill-none" />
                                <circle cx="128" cy="128" r="110" className="stroke-white/5 stroke-[16] fill-none" />
                                <motion.circle
                                    cx="128" cy="128" r="110"
                                    className="stroke-royalGold stroke-[16] fill-none"
                                    strokeDasharray="691"
                                    initial={{ strokeDashoffset: 691 }}
                                    animate={{ strokeDashoffset: 691 - (691 * (score / 100)) }}
                                    transition={{ duration: 2.5, ease: "easeOut", delay: 0.5 }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-7xl font-black text-white tracking-tighter drop-shadow-lg">{score}<span className="text-3xl text-royalGoldLight">%</span></span>
                                <span className="text-xs font-black text-royalGold tracking-[0.4em] mt-4 uppercase bg-royalGold/10 px-3 py-1 rounded border border-royalGold/20">Optimal</span>
                            </div>
                        </div>

                        <button onClick={() => setIsScanned(false)} className="mt-auto btn-dark text-xs uppercase tracking-widest w-full py-5 z-10 border-white/20 hover:border-royalGold">
                            Initialize New Scan
                        </button>
                    </div>

                    {/* Deep Keyword Analysis - Spans 7 cols */}
                    <div className="md:col-span-7 glass-card rounded-3xl p-10 border border-white/10 shadow-2xl flex flex-col">
                        <h3 className="text-2xl font-black font-heading mb-8 text-white tracking-tight border-b border-white/10 pb-6">Data Reconstruction Report</h3>

                        <div className="space-y-10 flex-grow">
                            <div>
                                <h4 className="flex items-center gap-3 text-royalGold text-sm font-black mb-6 uppercase tracking-[0.2em]">
                                    <FaCheckCircle className="text-lg" /> Validated Directives
                                </h4>
                                <div className="flex flex-wrap gap-3">
                                    {['React Ecosystem', 'TypeScript Validation', 'Node.js Backend', 'System Architecture', 'CI/CD Pipelines', 'Engineering Leadership', 'PostgreSQL', 'GraphQL APIs'].map((kw, i) => (
                                        <motion.span
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 1 + (i * 0.1), duration: 0.5 }}
                                            key={i}
                                            className="px-4 py-2 bg-black/50 border border-royalGold/30 text-white/90 text-xs font-bold uppercase tracking-wider rounded border-b-2 border-b-royalGold shadow-[0_4px_10px_rgba(255,215,0,0.1)]"
                                        >
                                            {kw}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="flex items-center gap-3 text-[#ff3333] text-sm font-black mb-6 uppercase tracking-[0.2em] relative">
                                    <FaTimesCircle className="text-lg relative z-10" /> Critical Deficits
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-8 bg-[#ff3333]/10 blur-xl pointer-events-none"></div>
                                </h4>
                                <div className="flex flex-wrap gap-3">
                                    {['Docker Containers', 'AWS Infrastructure', 'Web3 / Solidity', 'Kafka Event Streaming'].map((kw, i) => (
                                        <motion.span
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 2 + (i * 0.1), duration: 0.5 }}
                                            key={i}
                                            className="px-4 py-2 bg-[#1a0505] border border-[#ff3333]/40 text-[#ff8888] text-xs font-bold uppercase tracking-wider rounded border-b-2 border-b-[#ff3333]/60 shadow-[0_4px_10px_rgba(255,51,51,0.1)]"
                                        >
                                            {kw}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center text-sm font-bold text-white/40 uppercase tracking-widest">
                            <span>Algorithm Confidence: 94.2%</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse"></div> Link Active</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
