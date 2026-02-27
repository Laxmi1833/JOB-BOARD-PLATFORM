import { motion } from 'framer-motion';
import { FaChartPie, FaBriefcase, FaBookmark, FaUsers, FaArrowRight, FaStar, FaGlobe, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    return (
        <div className="flex h-[calc(100vh-80px)] overflow-hidden w-full relative z-10 bg-background">

            {/* Background Ambient Overlay */}
            <div className="absolute inset-0 z-0 mix-blend-screen opacity-30 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-royalGold/10 blur-[130px] rounded-full"></div>
            </div>

            {/* Sidebar - Command Center Navigation */}
            <motion.aside
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-72 border-r border-white/5 bg-black/80 backdrop-blur-3xl p-8 hidden md:flex flex-col gap-3 shadow-2xl z-20 relative"
            >
                <div className="flex items-center gap-3 mb-8 pl-4">
                    <div className="w-8 h-8 rounded bg-white/5 border border-royalGold/30 flex items-center justify-center text-royalGold shadow-[0_0_10px_rgba(255,215,0,0.2)]">
                        <FaShieldAlt />
                    </div>
                    <h3 className="text-xs uppercase text-white/50 font-black tracking-[0.2em]">Empire Hub</h3>
                </div>

                <SidebarItem icon={<FaChartPie />} label="Central Overview" active />
                <SidebarItem icon={<FaBriefcase />} label="Active Campaigns" />
                <SidebarItem icon={<FaStar />} label="Algorithm Score" />
                <SidebarItem icon={<FaBookmark />} label="Saved Targets" />
                <SidebarItem icon={<FaUsers />} label="Internal Network" />
                <SidebarItem icon={<FaGlobe />} label="Global Market" />

                <div className="mt-auto pt-8 border-t border-white/10">
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-royalGold to-yellow-600 p-[2px]">
                            <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs font-bold text-white">UX</div>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">Commander</p>
                            <p className="text-xs text-royalGold uppercase tracking-wider">Level 42</p>
                        </div>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-6 md:p-12 hide-scrollbar relative z-10">
                <header className="mb-14 flex justify-between items-end border-b border-white/5 pb-8">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-5xl font-black font-heading text-white mb-3 tracking-tight"
                        >
                            Welcome back, Commander
                        </motion.h1>
                        <p className="text-white/40 uppercase tracking-widest font-bold text-sm">System Status: <span className="text-[#00ff88]">Optimal</span> | Ascendant Path Active</p>
                    </div>
                    <Link to="/jobs" className="hidden md:flex btn-gold py-3 px-8 text-sm items-center gap-3 shadow-2xl">
                        Find Next Conquest <FaArrowRight />
                    </Link>
                </header>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard title="Algorithm Matches" value="142" icon={<FaBriefcase />} trend="+12 pending" delay={0.1} />
                    <StatCard title="Active Infiltrations" value="28" icon={<FaArrowRight />} trend="4 advancing" delay={0.2} />
                    <StatCard title="Global ATS Rating" value="86%" icon={<FaChartPie />} trend="Top 2% Tier" delay={0.3} isHighlight />
                    <StatCard title="Deployed Referrals" value="3" icon={<FaUsers />} trend="1 connection secured" delay={0.4} />
                </div>

                {/* Charts & Activity Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                        className="lg:col-span-2 glass-card rounded-2xl p-8 border border-white/5 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-royalGold/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                        <div className="flex justify-between items-center mb-10 relative z-10 border-b border-white/10 pb-6">
                            <div>
                                <h3 className="font-heading font-black text-2xl tracking-tight text-white mb-1">Ascension Progress</h3>
                                <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Current Development Vectors</p>
                            </div>
                            <Link to="/roadmap" className="text-royalGold text-sm font-bold hover:text-white transition-colors uppercase tracking-widest border border-royalGold/30 px-4 py-2 rounded">Execute Strategy</Link>
                        </div>

                        {/* High-End Progress Bars */}
                        <div className="space-y-8 mt-8 relative z-10">
                            <ProgressBar label="System Design Architecture" progress={85} />
                            <ProgressBar label="Advanced Cryptography" progress={60} />
                            <ProgressBar label="Quantum Computing Fundamentals" progress={30} />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                        className="glass-card rounded-2xl p-8 gold-glow-border flex flex-col items-center justify-center text-center relative overflow-hidden shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,215,0,0.05)_0%,transparent_100%)]"></div>

                        <h3 className="font-heading font-black text-2xl tracking-tight mb-8 w-full text-left relative z-10 border-b border-white/10 pb-6 text-white">Profile Potency</h3>

                        {/* Advanced Circular Progress */}
                        <div className="relative w-48 h-48 flex items-center justify-center mb-10 mt-4 relative z-10">
                            <div className="absolute inset-0 rounded-full border border-royalGold/10 animate-pulse-glow"></div>
                            <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
                                <circle cx="96" cy="96" r="84" className="stroke-black/50 stroke-[12] fill-none" />
                                <circle cx="96" cy="96" r="84" className="stroke-white/5 stroke-[12] fill-none" />
                                <motion.circle
                                    cx="96" cy="96" r="84"
                                    className="stroke-royalGold stroke-[12] fill-none"
                                    strokeDasharray="527"
                                    initial={{ strokeDashoffset: 527 }}
                                    animate={{ strokeDashoffset: 527 - (527 * 0.86) }}
                                    transition={{ duration: 2, ease: "easeOut", delay: 1 }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-5xl font-black text-white glow-text tracking-tighter drop-shadow-lg">86<span className="text-2xl text-royalGold">%</span></span>
                                <span className="text-[10px] text-royalGold uppercase font-black tracking-[0.3em] mt-2">Vanguard Tier</span>
                            </div>
                        </div>

                        <Link to="/ats-checker" className="w-full btn-dark text-sm uppercase tracking-widest py-4 relative z-10 border-white/20 hover:border-royalGold font-bold">
                            Initiate Optimization
                        </Link>
                    </motion.div>
                </div>

            </main>
        </div>
    );
}

function SidebarItem({ icon, label, active }) {
    return (
        <Link
            to="#"
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-400 group ${active
                    ? 'bg-gradient-to-r from-royalGold/10 to-transparent text-white border-l-2 border-royalGold shadow-inner'
                    : 'text-white/40 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                }`}
        >
            <span className={`text-xl transition-colors duration-400 ${active ? 'text-royalGold drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]' : 'group-hover:text-white/80'}`}>{icon}</span>
            <span className="font-bold text-sm tracking-wide">{label}</span>
            {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-royalGold animate-pulse"></span>}
        </Link>
    );
}

function StatCard({ title, value, icon, trend, delay, isHighlight }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`glass-card p-8 rounded-2xl relative overflow-hidden transition-all duration-500 shadow-xl ${isHighlight ? 'gold-glow-border bg-gradient-to-br from-royalGold/10 to-black/50 border-royalGold/30' : 'border border-white/5 hover:border-white/20'
                }`}
        >
            {/* Dynamic light sweep effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className={`p-4 rounded-xl ${isHighlight ? 'bg-royalGold/20 text-royalGold shadow-[0_0_15px_rgba(255,215,0,0.3)]' : 'bg-white/5 text-white/50 border border-white/5'}`}>
                    <div className="text-xl">{icon}</div>
                </div>
                <div className="px-3 py-1 rounded bg-black/50 border border-white/10 text-[10px] text-white/50 font-bold uppercase tracking-widest">{trend}</div>
            </div>

            <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-2 font-heading tracking-tight">{value}</h2>
                <h4 className="text-white/40 text-xs font-bold uppercase tracking-widest">{title}</h4>
            </div>

            {isHighlight && (
                <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-royalGold opacity-20 rounded-full blur-[50px] pointer-events-none mix-blend-screen"></div>
            )}
        </motion.div>
    );
}

function ProgressBar({ label, progress }) {
    return (
        <div className="group">
            <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-white/80 uppercase tracking-wider group-hover:text-white transition-colors">{label}</span>
                <span className="text-sm font-black text-royalGold">{progress}%</span>
            </div>
            <div className="h-3 w-full bg-black/80 border border-white/5 rounded-full overflow-hidden shadow-inner">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-royalGold/50 via-royalGold to-[#FFF5CC] relative shadow-[0_0_10px_rgba(255,215,0,0.5)]"
                >
                    {/* Internal Shimmer */}
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                </motion.div>
            </div>
        </div>
    );
}
