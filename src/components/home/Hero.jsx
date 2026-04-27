import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Globe, Building2, CheckCircle, Award, Briefcase } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-slate-900">
            {/* Background Orbs & Effects */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/20 -skew-x-12 translate-x-32 pointer-events-none" />
            <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-slate-800 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* Text Content */}
                    <div className="text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 group cursor-default">
                            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-none">Islamabad's Most Trusted Since 2012</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-[1.1] mb-8 uppercase">
                            One Link<span className="text-teal-500">.</span>
                        </h1>

                        <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-medium">
                            Join 10,000+ Pakistanis who trusted One Link for seamless UAE, Saudi Arabia, and GCC embassy verifications. Fast, secure, and professional.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-14">
                            <Link to="/contact" className="btn-secondary px-12 py-5 text-sm uppercase tracking-widest shadow-xl shadow-teal-500/10 animate-in fade-in slide-in-from-left-4 duration-700">
                                Get a Free Quote <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                            <Link to="/services" className="inline-flex items-center justify-center border border-white/20 text-white px-12 py-5 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300">
                                Our Services
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 pt-10 border-t border-white/5">
                            <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-all cursor-default group">
                                <ShieldCheck className="w-6 h-6 text-teal-500" />
                                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Verified Processing</span>
                            </div>
                            <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-all cursor-default group">
                                <Globe className="w-6 h-6 text-teal-500" />
                                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Global Acceptance</span>
                            </div>
                            <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-all cursor-default group">
                                <Building2 className="w-6 h-6 text-teal-500" />
                                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Embassy Standards</span>
                            </div>
                        </div>
                    </div>

                    {/* Visual Side: Professional Trust Graphic (Replacing Live Tracker) */}
                    <div className="relative hidden lg:block">
                        <div className="grid grid-cols-2 gap-6 relative z-10">
                            {/* Card 1: Expertise */}
                            <div className="bg-slate-800/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 mt-12 hover:-translate-y-2 transition-all duration-500">
                                <div className="w-14 h-14 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6 group">
                                    <Award className="w-7 h-7 text-teal-500" />
                                </div>
                                <h3 className="text-white font-heading font-bold text-xl mb-3">Certified Official</h3>
                                <p className="text-slate-400 text-xs font-medium leading-relaxed">Direct interaction with MOFA, HEC, and all foreign missions in Islamabad.</p>
                            </div>

                            {/* Card 2: Speed */}
                            <div className="bg-slate-800/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 hover:-translate-y-2 transition-all duration-500">
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                                    <CheckCircle className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-white font-heading font-bold text-xl mb-3">100% Success</h3>
                                <p className="text-slate-400 text-xs font-medium leading-relaxed">Zero document rejection track record across 125+ Hague members.</p>
                            </div>

                            {/* Card 3: Experience */}
                            <div className="bg-slate-800/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 hover:-translate-y-2 transition-all duration-500">
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                                    <Briefcase className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-white font-heading font-bold text-xl mb-3">12+ Years</h3>
                                <p className="text-slate-400 text-xs font-medium leading-relaxed"> Islamabad's leading agency for specialized degree attestation.</p>
                            </div>

                            {/* Card 4: Global Reach */}
                            <div className="bg-teal-600/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-teal-500/20 mt-12 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Globe className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-white font-heading font-bold text-xl mb-3">Global Hub</h3>
                                <p className="text-slate-100/60 text-xs font-medium leading-relaxed">Processing documents for UAE, Saudi, Europe, & North America.</p>
                            </div>
                        </div>

                        {/* Decorative Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
