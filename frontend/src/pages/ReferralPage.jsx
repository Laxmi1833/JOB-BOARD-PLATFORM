import { motion } from 'framer-motion';
import { FaUserPlus, FaNetworkWired, FaBuilding, FaGlobeAmericas, FaShieldAlt } from 'react-icons/fa';

export default function ReferralPage() {
    const companies = [
        { id: 1, name: 'Google', roles: 12, connections: 3, tier: 'Tier 1', icon: 'G' },
        { id: 2, name: 'Stripe', roles: 5, connections: 1, tier: 'Tier 1', icon: 'S' },
        { id: 3, name: 'OpenAI', roles: 3, connections: 2, tier: 'Vanguard', icon: 'O' },
        { id: 4, name: 'Coinbase', roles: 8, connections: 4, tier: 'Tier 2', icon: 'C' },
        { id: 5, name: 'Airbnb', roles: 14, connections: 6, tier: 'Tier 1', icon: 'A' },
        { id: 6, name: 'Palantir', roles: 2, connections: 1, tier: 'Vanguard', icon: 'P' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10 w-full min-h-screen">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-royalGold/5 blur-[150px] rounded-full pointer-events-none mix-blend-screen -z-10"></div>

            <div className="flex flex-col lg:flex-row gap-16">
                <div className="lg:w-1/3">
                    <div className="sticky top-24">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-royalGold/20 to-black border border-royalGold/30 flex items-center justify-center text-3xl text-royalGold mb-8 shadow-[0_0_30px_rgba(255,215,0,0.15)]"
                        >
                            <FaNetworkWired />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-6xl md:text-7xl font-black font-heading text-white tracking-tighter mb-6 drop-shadow-xl leading-[0.9]"
                        >
                            THE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-royalGold to-[#FFE866]">SYNDICATE</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-white/40 text-sm uppercase tracking-widest font-bold mb-10 border-l-2 border-white/20 pl-4 py-1"
                        >
                            Bypass the algorithmic gatekeepers. Initiate direct contact sequences with embedded insiders.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="glass-card p-8 rounded-2xl border border-white/10 gold-glow-border relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-royalGold/10 rounded-full blur-[40px] pointer-events-none mix-blend-screen"></div>

                            <h3 className="text-xl font-heading font-black text-white mb-6 border-b border-white/10 pb-4 flex items-center gap-3">
                                <FaShieldAlt className="text-royalGold" /> Clearance Check
                            </h3>

                            <div className="space-y-6 relative z-10">
                                <div>
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 text-white/50">
                                        <span>Reputation Score</span>
                                        <span className="text-white">94/100</span>
                                    </div>
                                    <div className="h-2 w-full bg-black/50 border border-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-royalGold/50 to-royalGold w-[94%] shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
                                    </div>
                                </div>

                                <p className="text-xs text-royalGold font-bold uppercase tracking-[0.2em] bg-royalGold/10 p-3 rounded border border-royalGold/20 leading-loose">
                                    Clearance Granted. You are authorized to contact Vanguard Tier operatives.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="lg:w-2/3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {companies.map((company, idx) => (
                            <CompanyCard key={company.id} company={company} delay={0.2 + (idx * 0.1)} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function CompanyCard({ company, delay }) {
    const isVanguard = company.tier === 'Vanguard';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
            className={`glass-card p-8 rounded-2xl group cursor-pointer transition-all duration-500 relative overflow-hidden shadow-xl
        ${isVanguard ? 'border-royalGold/30 hover:border-royalGold border-t-2' : 'border border-white/5 hover:border-white/30'}
      `}
        >
            {/* Background Hover Effect */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen
        ${isVanguard ? 'bg-gradient-to-br from-royalGold/10 to-transparent' : 'bg-gradient-to-br from-white/5 to-transparent'}
      `}></div>

            {isVanguard && (
                <div className="absolute top-4 right-4 text-[9px] font-black uppercase tracking-[0.3em] bg-royalGold text-black px-2 py-1 rounded-sm shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                    Vanguard
                </div>
            )}

            <div className="flex items-center gap-6 mb-8 relative z-10">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center font-black text-3xl font-heading shadow-inner duration-500
          ${isVanguard ? 'bg-gradient-to-br from-black to-[#111] border border-royalGold/50 text-royalGold shadow-[inset_0_0_20px_rgba(255,215,0,0.2)] group-hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]' : 'bg-black/80 border border-white/10 text-white/40 group-hover:text-white transition-colors'}
        `}>
                    {company.icon}
                </div>
                <div>
                    <h3 className="text-2xl font-black font-heading text-white tracking-tight">{company.name}</h3>
                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mt-1">
                        <FaGlobeAmericas /> {company.tier}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 relative z-10 border-t border-white/10 pt-6">
                <div>
                    <p className="text-[10px] uppercase font-bold text-white/30 tracking-[0.2em] mb-1">Open Positions</p>
                    <p className="text-2xl font-black text-white">{company.roles}</p>
                </div>
                <div>
                    <p className="text-[10px] uppercase font-bold text-white/30 tracking-[0.2em] mb-1">Inside Agents</p>
                    <p className="text-2xl font-black text-white flex items-center gap-2">
                        {company.connections} <FaUserPlus className="text-sm text-royalGold opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                </div>
            </div>

            <button className={`w-full py-4 text-xs font-bold uppercase tracking-[0.2em] rounded border transition-all duration-500 shadow-lg relative z-10
        ${isVanguard ? 'bg-royalGold/10 border-royalGold text-royalGold hover:bg-royalGold hover:text-black hover:shadow-[0_0_20px_rgba(255,215,0,0.6)]' : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/30'}
      `}>
                Initiate Protocol
            </button>

            {/* Abstract Design Element */}
            <div className="absolute -bottom-10 -right-10 text-[120px] font-black font-heading text-white/5 mix-blend-overlay group-hover:scale-110 transition-transform duration-700 pointer-events-none select-none">
                {company.icon}
            </div>
        </motion.div>
    );
}
