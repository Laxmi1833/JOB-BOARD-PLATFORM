import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCrown } from 'react-icons/fa';
import { GoldenCursor } from './WowFactors';

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-background relative overflow-hidden text-white flex flex-col">
            <GoldenCursor />
            {/* Micro-particle background effect (CSS based for now) */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,215,0,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}>
            </div>

            <nav className="fixed top-0 w-full z-50 glass-card px-6 py-4 flex items-center justify-between border-b border-white/5">
                <Link to="/" className="flex items-center gap-3 group">
                    <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.5 }}
                        className="text-royalGold text-2xl"
                    >
                        <FaCrown />
                    </motion.div>
                    <span className="font-heading font-bold text-xl tracking-wider text-gold-gradient">
                        THE GOLDEN EMPIRE
                    </span>
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/jobs" className="hover:text-royalGold transition-colors text-sm font-medium">Jobs</Link>
                    <Link to="/roadmap" className="hover:text-royalGold transition-colors text-sm font-medium">Roadmap</Link>
                    <Link to="/referrals" className="hover:text-royalGold transition-colors text-sm font-medium">Referrals</Link>
                    <Link to="/dashboard" className="px-4 py-2 text-sm font-medium glass-card hover:bg-white/10 rounded-full border-royalGold/30 transition-all hover:shadow-[0_0_15px_rgba(255,215,0,0.2)]">
                        Command Center
                    </Link>
                    <Link to="/login" className="btn-gold py-2 px-5 text-sm">
                        Enter Empire
                    </Link>
                </div>
            </nav>

            <main className="flex-grow pt-20 relative z-10 w-full">
                <Outlet />
            </main>

            <footer className="z-10 border-t border-white/10 glass-card py-8 mt-auto">
                <div className="container mx-auto px-6 text-center">
                    <div className="w-16 h-1 bg-gradient-to-r from-transparent via-royalGold to-transparent mx-auto mb-6"></div>
                    <p className="text-white/50 text-sm font-medium">
                        &copy; {new Date().getFullYear()} The Golden Empire. A Realm Where Ideas Rise and Innovation Reigns.
                    </p>
                </div>
            </footer>
        </div>
    );
}
