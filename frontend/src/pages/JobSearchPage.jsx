import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaFilter, FaBuilding, FaMapMarkerAlt, FaBriefcase, FaBookmark, FaRegBookmark, FaEthereum, FaRobot } from 'react-icons/fa';

export default function JobSearchPage() {
    const [searchTerm, setSearchTerm] = useState('');

    // High-End Mock Jobs Data
    const jobs = [
        { id: 1, title: 'Founding Engineer, ZK-Rollups', company: 'Nexus Protocol', location: 'Remote Global', type: 'Full-time', salary: '$200k - $300k + Equity', isSaved: false, tags: ['Web3', 'Rust', 'Cryptography'], icon: <FaEthereum className="text-[#627EEA]" /> },
        { id: 2, title: 'Principal AI Systems Architect', company: 'OmniMind Labs', location: 'San Francisco, CA', type: 'Full-time', salary: '$350k - $500k', isSaved: true, tags: ['AI/ML', 'PyTorch', 'Cuda'], icon: <FaRobot className="text-royalGold" /> },
        { id: 3, title: 'Director of Product Engineering', company: 'Palantir Systems', location: 'New York / London', type: 'Full-time', salary: '$280k - $400k', isSaved: false, tags: ['Leadership', 'Distributed Systems'], icon: <FaBuilding className="text-white/80" /> },
        { id: 4, title: 'Lead Quantitative Developer', company: 'Citadel Securities', location: 'Chicago / Miami', type: 'Full-time', salary: '$400k - $800k', isSaved: false, tags: ['C++', 'Low Latency', 'HFT'], icon: <FaChartLine className="text-[#00ff88]" /> },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10 w-full min-h-screen">
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-royalGold/5 blur-[150px] rounded-full pointer-events-none mix-blend-screen"></div>

            <div className="flex flex-col mb-16 gap-4">
                <h1 className="text-5xl md:text-7xl font-black font-heading text-white tracking-tighter drop-shadow-xl">
                    GLOBAL <br />OPPORTUNITIES
                </h1>
                <p className="text-white/40 text-lg uppercase tracking-widest font-bold max-w-xl">
                    Scour the digital landscape for the highest tier roles in frontier tech.
                </p>
            </div>

            {/* Advanced Filter Panel */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="glass-card rounded-2xl p-8 border border-white/5 mb-16 shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-royalGold to-transparent"></div>

                <div className="flex flex-col lg:flex-row gap-6 mb-8">
                    <div className="relative flex-grow group">
                        <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white/30 text-lg group-focus-within:text-royalGold transition-colors" />
                        <input
                            type="text"
                            placeholder="Query matrix by title, sector, or exact skill..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl pl-16 pr-6 py-5 text-white text-lg focus:outline-none focus:border-royalGold/50 focus:bg-black transition-all shadow-inner"
                        />
                    </div>
                    <button className="btn-dark py-5 px-10 flex items-center justify-center gap-3 text-lg">
                        <FaFilter /> Parameters
                    </button>
                    <button className="btn-gold py-5 px-12 text-lg">Initialize</button>
                </div>

                {/* Mock Filter Toggles */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
                    <span className="text-xs font-bold text-white/30 uppercase tracking-widest mr-4 flex items-center">Active Filters:</span>
                    {['Remote Only', 'L7 / Staff+', 'Web3 / Crypto', 'AI Infrastructure', '$250k+ Base'].map((filter, i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group">
                            <div className="w-5 h-5 rounded border border-white/20 flex items-center justify-center bg-black/40 group-hover:border-royalGold transition-colors shadow-inner">
                                <input type="checkbox" className="hidden peer" />
                                <motion.div className="w-3 h-3 bg-royalGold rounded-sm scale-0 peer-checked:scale-100 transition-transform shadow-[0_0_8px_rgba(255,215,0,0.8)]" />
                            </div>
                            <span className="text-sm font-medium text-white/50 group-hover:text-white transition-colors">{filter}</span>
                        </label>
                    ))}
                </div>
            </motion.div>

            {/* Search Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {jobs.map((job, idx) => (
                    <JobCard key={job.id} job={job} delay={idx * 0.15} />
                ))}
            </div>
        </div>
    );
}

function FaChartLine(props) {
    return <span {...props}><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M16 11.78a2 2 0 0 0 .59-1.38a2 2 0 0 0-2-2a2 2 0 0 0-2 2a2 2 0 0 0 .59 1.38l-2.09 3.09a2 2 0 0 0-1.07-.3h-.06a2 2 0 0 0-1.09.33l-3.32-3.33a2 2 0 0 0 .61-1.39a2 2 0 0 0-2-2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 .63-1.42l3.29 3.29A2 2 0 0 0 9 14.94v.06a2 2 0 0 0 2 2a2 2 0 0 0 2-2v-.06a2 2 0 0 0-1.09-.33l2.09-3.09a2 2 0 0 0 1.07.3h.06a2 2 0 0 0 1.09-.33l1.83.61c0 .06-.06.12-.06.21a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2a2 2 0 0 0-2.06 1.83z"></path></svg></span>
}

function JobCard({ job, delay }) {
    const [isSaved, setIsSaved] = useState(job.isSaved);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8, scale: 1.01 }}
            className="glass-card rounded-2xl p-8 group cursor-pointer transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] border border-white/5 hover:border-royalGold/40 relative overflow-hidden"
        >
            {/* Card Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-royalGold/0 via-transparent to-royalGold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center text-2xl shadow-inner group-hover:border-royalGold/50 transition-colors">
                        {job.icon}
                    </div>
                    <div>
                        <h3 className="text-2xl font-black font-heading tracking-tight text-white group-hover:text-royalGold transition-colors duration-300 mb-1">
                            {job.title}
                        </h3>
                        <div className="flex items-center gap-2 text-white/50 text-sm font-semibold uppercase tracking-wider">
                            <FaBuilding /> {job.company}
                        </div>
                    </div>
                </div>
                <button
                    onClick={(e) => { e.stopPropagation(); setIsSaved(!isSaved); }}
                    className={`text-2xl transition-all duration-300 p-2 rounded-full hover:bg-white/10 ${isSaved ? 'text-royalGold drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]' : 'text-white/20 hover:text-white'}`}
                >
                    {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                </button>
            </div>

            <div className="flex flex-wrap gap-3 mb-8 relative z-10">
                {job.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-xs font-bold uppercase tracking-wider rounded group-hover:border-white/20 transition-colors">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex justify-between items-end pt-6 border-t border-white/10 relative z-10">
                <div>
                    <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest mb-2">
                        <FaMapMarkerAlt /> {job.location} <span className="mx-1">•</span> <FaBriefcase /> {job.type}
                    </div>
                    <span className="font-black text-xl text-white">{job.salary}</span>
                </div>

                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:bg-royalGold group-hover:text-black group-hover:border-royalGold transition-all duration-300">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
            </div>
        </motion.div>
    );
}
