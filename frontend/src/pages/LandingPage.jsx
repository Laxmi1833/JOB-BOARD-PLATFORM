import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCrown, FaBriefcase, FaChartLine, FaUsers, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

export default function LandingPage() {
    const { scrollYProgress } = useScroll();
    const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const opacityFade = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div className="flex flex-col w-full bg-background relative selection:bg-royalGold selection:text-black">

            {/* Cinematic Spotlight Background */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-royalGold/5 blur-[120px] rounded-full animate-spotlight"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#FFD700]/5 blur-[150px] rounded-full animate-spotlight" style={{ animationDelay: '-5s' }}></div>
            </div>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
                <motion.div
                    style={{ y: yParallax, opacity: opacityFade }}
                    className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center justify-center"
                >
                    {/* Subtle Empire Logo Above Title */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="w-20 h-20 mb-8 border border-white/10 rounded-full flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_30px_rgba(255,215,0,0.1)]"
                    >
                        <FaCrown className="text-3xl text-royalGold filter drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
                    </motion.div>

                    {/* Master Typography */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-8xl lg:text-[7.5rem] font-black font-heading leading-[0.9] tracking-tighter mb-8 text-gold-gradient"
                    >
                        THE GOLDEN<br />EMPIRE
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="text-xl md:text-2xl lg:text-3xl text-white/50 font-light mb-16 italic tracking-wide max-w-3xl"
                    >
                        "A Realm Where Ideas Rise and Innovation Reigns."
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.9 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto"
                    >
                        <Link to="/login" className="btn-gold text-sm md:text-base w-full sm:w-auto flex items-center justify-center gap-3 group">
                            Enter the Empire
                            <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                                <FaArrowRight />
                            </motion.span>
                        </Link>
                        <Link to="/jobs" className="btn-dark text-sm md:text-base w-full sm:w-auto shadow-2xl">
                            Explore Opportunities
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Floating Background Particles */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{
                                y: Math.random() * window.innerHeight,
                                x: Math.random() * window.innerWidth,
                                scale: Math.random() * 0.5 + 0.5
                            }}
                            animate={{
                                y: [null, Math.random() * window.innerHeight * -1.5],
                                opacity: [0, Math.random() * 0.5 + 0.1, 0]
                            }}
                            transition={{
                                duration: Math.random() * 10 + 10,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            className="absolute w-1 h-1 bg-royalGold rounded-full shadow-[0_0_10px_rgba(255,215,0,0.8)]"
                        />
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-32 px-6 relative z-10 border-t border-white/5 bg-gradient-to-b from-transparent to-black/80">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-5xl md:text-6xl font-black font-heading mb-6 tracking-tight text-white drop-shadow-lg">
                            Empire Arsenal
                        </h2>
                        <div className="w-16 h-1 mx-auto rounded-full glow-line"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<FaChartLine />}
                            title="Intelligence Engine"
                            desc="AI-driven algorithms to perfectly position your career trajectory."
                            delay={0.1}
                        />
                        <FeatureCard
                            icon={<FaBriefcase />}
                            title="ATS Analyzer"
                            desc="Deconstruct the gatekeeper algorithms and optimize your profile."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={<FaCrown />}
                            title="Career Roadmaps"
                            desc="Curated progression paths designed for the elite tier of tech."
                            delay={0.3}
                        />
                        <FeatureCard
                            icon={<FaUsers />}
                            title="Referral Network"
                            desc="Bypass traditional barriers by directly connecting with insiders."
                            delay={0.4}
                        />
                    </div>
                </div>
            </section>

            {/* How it Works - Cinematic Timeline */}
            <section className="py-32 px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-5xl md:text-6xl font-black font-heading mb-6 text-gold-gradient">
                            Rise to Power
                        </h2>
                        <p className="text-white/40 text-lg uppercase tracking-widest font-bold">The Ascension Protocol</p>
                    </div>

                    <div className="space-y-32">
                        <TimelineStep
                            number="01"
                            title="Forge Your Identity"
                            desc="Upload your background attributes and let our parsing engines rebuild your digital persona. We highlight what empires look for."
                            align="left"
                        />
                        <TimelineStep
                            number="02"
                            title="Consult the Oracle"
                            desc="Gain access to highly curated, premium job drops. Follow AI-generated roadmaps to cover your skill deficits instantly."
                            align="right"
                        />
                        <TimelineStep
                            number="03"
                            title="Claim the Throne"
                            desc="Deploy your optimized profile through our internal referral network. Skip the screening line and execute your final coup."
                            align="left"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, desc, delay }) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // 3D tilt effect logic 
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        cardRef.current.style.transition = "none";
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        cardRef.current.style.transition = "all 0.5s ease";
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="perspective-1000"
        >
            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="glass-card p-10 h-full rounded-2xl group flex flex-col items-start transition-all"
                style={{ transformStyle: 'preserve-3d' }}
            >
                <div className="text-4xl text-royalGold mb-8 drop-shadow-[0_0_15px_rgba(255,215,0,0.6)] group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500 ease-out" style={{ transform: 'translateZ(30px)' }}>
                    {icon}
                </div>
                <h3 className="text-2xl font-black font-heading tracking-tight mb-4 text-white group-hover:text-royalGold transition-colors duration-500" style={{ transform: 'translateZ(20px)' }}>{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ transform: 'translateZ(10px)' }}>{desc}</p>

                {/* Abstract design element inside card */}
                <div className="absolute -bottom-6 -right-6 text-[10rem] font-bold text-white/5 pointer-events-none select-none font-heading mix-blend-overlay group-hover:text-royalGold/5 transition-colors duration-700">
                    {title.charAt(0)}
                </div>
            </div>
        </motion.div>
    );
}

function TimelineStep({ number, title, desc, align }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-20%" }}
            className={`flex flex-col md:flex-row items-center gap-12 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}
        >
            <div className="w-full md:w-1/2 flex items-center justify-center relative">
                <div className="text-[12rem] lg:text-[18rem] font-black font-heading text-white/5 leading-none select-none absolute z-0 drop-shadow-[0_0_50px_rgba(255,215,0,0.05)]">
                    {number}
                </div>
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-full max-w-sm aspect-square glass-card rounded-3xl z-10 gold-glow-border relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-royalGold/10"></div>
                    {/* Decorative geometric shapes */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-royalGold/30 rotate-45"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/10 rounded-full"></div>
                </motion.div>
            </div>

            <div className={`w-full md:w-1/2 z-10 ${align === 'right' ? 'md:text-right' : ''}`}>
                <h4 className="text-royalGold font-bold tracking-widest text-sm uppercase mb-4">Phase {number}</h4>
                <h3 className="text-4xl md:text-5xl font-black font-heading tracking-tight text-white mb-6 leading-tight">{title}</h3>
                <p className="text-lg text-white/50 leading-relaxed max-w-lg">{desc}</p>
            </div>
        </motion.div>
    );
}
