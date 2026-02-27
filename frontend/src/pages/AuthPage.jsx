import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGoogle, FaGithub, FaCrown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function AuthPage({ isLogin = true }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-6 relative z-10 py-20">

            {/* Immersive Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-screen opacity-40">
                <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] bg-royalGold/10 blur-[100px] rounded-full animate-pulse-glow" />
                <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card w-full max-w-lg p-10 md:p-14 rounded-2xl relative z-10 overflow-hidden shadow-2xl border border-white/5"
            >
                {/* Subtle top edge highlight */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royalGold/50 to-transparent opacity-50"></div>

                <div className="flex justify-center mb-10">
                    <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.8, ease: "anticipate" }}
                        className="w-16 h-16 rounded-full bg-black/50 border border-royalGold/30 flex items-center justify-center text-royalGold text-2xl shadow-[0_0_20px_rgba(255,215,0,0.15)] glow-line"
                    >
                        <FaCrown />
                    </motion.div>
                </div>

                <h2 className="text-4xl font-black text-center font-heading text-white mb-4 tracking-tight drop-shadow-md">
                    {isLogin ? 'Access Empire' : 'Claim Your Rank'}
                </h2>
                <p className="text-center text-white/40 mb-10 text-sm font-medium tracking-wide uppercase">
                    {isLogin ? 'Authenticate to Command Center' : 'Forge your path to the 1%'}
                </p>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="relative group">
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-lg px-5 pt-7 pb-3 text-white focus:outline-none focus:border-royalGold/50 focus:bg-black/90 focus:shadow-[0_0_15px_rgba(255,215,0,0.1)] transition-all peer"
                            placeholder=" "
                            required
                        />
                        <label
                            htmlFor="email"
                            className={`absolute left-5 transition-all duration-300 pointer-events-none font-medium
                ${email ? 'top-3 text-xs text-royalGold uppercase tracking-wider' : 'top-5 text-sm text-white/30 peer-focus:top-3 peer-focus:text-xs peer-focus:text-royalGold peer-focus:uppercase peer-focus:tracking-wider'}
              `}
                        >
                            Email Address
                        </label>
                    </div>

                    <div className="relative group">
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-lg px-5 pt-7 pb-3 text-white focus:outline-none focus:border-royalGold/50 focus:bg-black/90 focus:shadow-[0_0_15px_rgba(255,215,0,0.1)] transition-all peer"
                            placeholder=" "
                            required
                        />
                        <label
                            htmlFor="password"
                            className={`absolute left-5 transition-all duration-300 pointer-events-none font-medium
                ${password ? 'top-3 text-xs text-royalGold uppercase tracking-wider' : 'top-5 text-sm text-white/30 peer-focus:top-3 peer-focus:text-xs peer-focus:text-royalGold peer-focus:uppercase peer-focus:tracking-wider'}
              `}
                        >
                            Master Password
                        </label>
                    </div>

                    <button type="submit" className="w-full btn-gold mt-4 shadow-lg">
                        {isLogin ? 'Authenticate' : 'Initialize Account'}
                    </button>
                </form>

                <div className="mt-10">
                    <div className="relative flex items-center justify-center">
                        <div className="border-t border-white/10 w-full absolute top-1/2 -translate-y-1/2"></div>
                        <span className="bg-[#0f0f15] px-4 text-[10px] text-white/30 relative font-bold uppercase tracking-[0.2em]">External Protocol</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-lg hover:bg-white/10 transition-all hover:border-white/30 text-sm font-semibold group perspective-1000">
                            <FaGoogle className="text-white group-hover:scale-110 transition-transform" /> <span className="text-white/80">Google</span>
                        </button>
                        <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-lg hover:bg-white/10 transition-all hover:border-white/30 text-sm font-semibold group perspective-1000">
                            <FaGithub className="text-white group-hover:scale-110 transition-transform" /> <span className="text-white/80">GitHub</span>
                        </button>
                    </div>
                </div>

                <p className="text-center text-sm font-medium text-white/40 mt-10">
                    {isLogin ? "No access privileges? " : "Already authenticated? "}
                    <Link to={isLogin ? "/signup" : "/login"} className="text-royalGold hover:text-royalGoldLight transition-colors underline underline-offset-4 decoration-royalGold/30">
                        {isLogin ? "Request Entry" : "Return to Login"}
                    </Link>
                </p>

            </motion.div>
        </div>
    );
}
