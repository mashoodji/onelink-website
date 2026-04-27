import { Helmet } from 'react-helmet-async';
import {
    Shield, Target, Zap, Heart, CheckCircle2, Award,
    Clock, Users, Globe, MapPin, ArrowRight, MessageSquare,
    Quote, Landmark, ShieldCheck, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
    const stats = [
        { label: 'Founded', value: '2012', icon: Clock, detail: '12+ Years of Excellence' },
        { label: 'Attested', value: '10K+', icon: Award, detail: 'Zero Rejection Rate' },
        { label: 'Global Reach', value: '125+', icon: Globe, detail: 'Hague Member Countries' },
        { label: 'Expert Staff', value: '15+', icon: Users, detail: 'Specialized Consultants' },
    ];

    const values = [
        {
            title: 'Extreme Precision',
            desc: 'Our 3-tier verification protocol ensures every document is embassy-ready before it leaves our office.',
            icon: Target
        },
        {
            title: 'Digital Sovereignty',
            desc: 'We use encrypted tracking and secure vault storage for your sensitive personal and academic records.',
            icon: Shield
        },
        {
            title: 'Direct Interaction',
            desc: 'No middlemen. We interact directly with MOFA, HEC, and Islamabad missions for authentic results.',
            icon: Landmark
        },
    ];

    return (
        <div className="bg-white min-h-screen">
            <Helmet>
                <title>About One Link | Pakistan's Premier Legalization Consultancy</title>
                <meta name="description" content="Established in 2012, One Link is Islamabad's leading authority in document attestation, bridging the gap between Pakistani professionals and global opportunities." />
            </Helmet>

            {/* Premium Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-slate-950">
                {/* Background Design Elements */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-900/40 -skew-x-12 translate-x-32 pointer-events-none" />
                <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-teal-600/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <div className="section-label mb-6">
                            <span className="w-8 h-px bg-teal-500"></span>Our Foundation & Legacy
                        </div>
                        <h1 className="text-5xl md:text-8xl font-heading font-bold text-white leading-[1.05] mb-10 uppercase">
                            One Link<span className="text-teal-500">.</span>
                        </h1>
                        <p className="text-slate-400 text-xl md:text-2xl leading-relaxed font-medium max-w-2xl mb-12">
                            Established in 2012, One Link was born out of a necessity for precision. We transform the complex bureaucracy of international attestation into a seamless, secure journey.
                        </p>

                        {/* Hero Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/5">
                            {stats.map((stat, i) => (
                                <div key={i} className="group">
                                    <div className="text-3xl md:text-4xl font-heading font-bold text-white mb-1 group-hover:text-teal-400 transition-colors">{stat.value}</div>
                                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2">{stat.label}</div>
                                    <p className="text-[11px] text-slate-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">{stat.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Purpose */}
            <section className="py-24 md:py-32 relative">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <div className="section-label mb-6">
                                <span className="w-8 h-px bg-teal-600"></span>Why We Started
                            </div>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-8 leading-tight">
                                Because a document isn't just paper—it's a <span className="text-teal-600 underline decoration-teal-100 underline-offset-8">gate.</span>
                            </h2>
                            <div className="space-y-6 text-slate-500 text-lg leading-relaxed font-medium italic mb-10">
                                <p className="relative pl-10">
                                    <Quote className="absolute top-0 left-0 w-8 h-8 text-teal-100 -translate-y-2" />
                                    "When we founded One Link in 2012, we saw countless professionals losing life-changing opportunities simply because of a missing stamp or a minor verification error. We set out to change that."
                                </p>
                            </div>
                            <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-600/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-teal-600/10 transition-colors" />
                                <h3 className="font-heading font-bold text-2xl text-slate-900 mb-6 flex items-center gap-3">
                                    <Sparkles className="w-6 h-6 text-teal-600" /> Our Mission
                                </h3>
                                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                                    To provide a zero-error legalization bridge that empowers Pakistanis to achieve their global ambitions with absolute confidence and security.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-6">
                            {values.map((v, i) => (
                                <div key={i} className="flex gap-8 p-10 rounded-[3rem] bg-white border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-1.5 h-full bg-slate-50 group-hover:bg-teal-600 transition-colors" />
                                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-slate-900 transition-all duration-300">
                                        <v.icon className="w-8 h-8 text-slate-900 group-hover:text-teal-400 transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-bold text-xl text-slate-900 mb-3 uppercase tracking-tight">{v.title}</h4>
                                        <p className="text-slate-500 leading-relaxed font-medium text-base">{v.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones / History */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-1/2 h-full bg-teal-600/5 -skew-x-12 translate-x-32 pointer-events-none" />
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20 max-w-2xl mx-auto">
                        <div className="section-label justify-center mb-4">
                            <span className="w-6 h-px bg-teal-600"></span>Our Journey
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 leading-tight">A Decade of Integrity.</h2>
                        <p className="text-slate-500 mt-4 text-lg font-medium">Significant moments in our journey since 2012, building a legacy of trust across Pakistan.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative z-10">
                        {[
                            { year: '2012', title: 'The Genesis', desc: 'Launched in Islamabad with a focus on UAE & Saudi embassy relations.' },
                            { year: '2017', title: '5,000 Verified', desc: 'Crossed a major milestone in document processing with zero original loss.' },
                            { year: '2023', title: 'Digital Era', desc: 'Integration of QR-coded verification and HEC direct portal workflows.' },
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] relative group hover:-translate-y-2 transition-all duration-500">
                                <div className="text-7xl font-heading font-black text-slate-50 group-hover:text-teal-50/50 absolute top-6 right-8 transition-colors italic leading-none pointer-events-none select-none">{item.year}</div>
                                <h4 className="text-2xl font-heading font-bold text-slate-900 mb-4 relative z-10">{item.title}</h4>
                                <p className="text-slate-500 font-medium relative z-10 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
