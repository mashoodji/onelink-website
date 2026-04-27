import { Link } from 'react-router-dom';
import { ArrowRight, Search, Globe, ShieldCheck, Truck, CheckCircle } from 'lucide-react';

export default function Process() {
    const steps = [
        {
            title: 'Expert Consultation',
            icon: Search,
            desc: 'Our specialists review your documents to ensure they meet the specific requirements of HEC, MOFA, and the target Embassy.',
        },
        {
            title: 'Secure Collection',
            icon: Globe,
            desc: 'Original documents are safely collected at our Islamabad office or via our gold-standard secure courier partners.',
        },
        {
            title: 'Verified Processing',
            icon: ShieldCheck,
            desc: 'We manage the entire attestation chain, direct interaction with government departments and foreign missions.',
        },
        {
            title: 'Final Delivery',
            icon: Truck,
            desc: 'Your fully legalized credentials are returned to you, complete with official stamps and QR-coded verification.',
        }
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Subtle Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-20 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Header */}
                <div className="flex flex-col lg:flex-row items-end justify-between gap-10 mb-20">
                    <div className="max-w-xl">
                        <div className="section-label">
                            <span className="w-6 h-px bg-teal-600"></span>Professional Workflow
                        </div>
                        <h2 className="section-title">Documents Legalized <span className="text-teal-600">Simultaneously.</span></h2>
                    </div>
                    <p className="text-slate-500 font-medium max-w-sm mb-2 text-sm leading-relaxed">
                        Our optimized processing pipeline ensures that HEC, MOFA, and Embassy attestation happens in the fastest legal timeframe possible.
                    </p>
                </div>

                {/* Professional Flow Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 px-2">
                    {steps.map((step, i) => (
                        <div key={i} className="group relative">
                            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 h-full flex flex-col border-b-[6px] border-b-slate-50 hover:border-b-teal-500 relative overflow-hidden">

                                {/* Background Number */}
                                <div className="absolute top-4 right-6 text-9xl font-heading font-black text-slate-50 group-hover:text-teal-50/50 transition-colors pointer-events-none select-none italic">
                                    {i + 1}
                                </div>

                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-teal-50 transition-colors relative z-10">
                                    <step.icon className="w-8 h-8 text-slate-800 group-hover:text-teal-600 transition-colors" />
                                </div>

                                <h3 className="font-heading font-bold text-2xl text-slate-900 mb-4 tracking-tight uppercase leading-none relative z-10">{step.title}</h3>
                                <p className="text-slate-500 text-[13px] leading-relaxed font-medium mb-8 pr-4 relative z-10">
                                    {step.desc}
                                </p>

                                {/* Status Indicator */}
                                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center gap-2 relative z-10">
                                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Compliant Step</span>
                                </div>
                            </div>

                            {/* Connector Arrow (Desktop) */}
                            {i < 3 && (
                                <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-slate-100 -translate-y-1/2 z-20 border-4 border-white shadow-sm" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Results Strip */}
                <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-20">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <span className="text-sm font-bold text-slate-700 uppercase tracking-wider leading-none">Verified Originals</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <span className="text-sm font-bold text-slate-700 uppercase tracking-wider leading-none">Embassy Approved</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <span className="text-sm font-bold text-slate-700 uppercase tracking-wider leading-none">Secure Transit</span>
                    </div>
                </div>

                {/* Specialized Help Button */}
                <div className="mt-24 text-center">
                    <Link to="/contact" className="btn-primary px-14 py-6 rounded-[2rem] text-sm uppercase tracking-widest inline-flex items-center gap-3 shadow-2xl shadow-teal-500/20 group">
                        Start My Application <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <p className="mt-8 text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">Free document evaluation available 24/7</p>
                </div>

            </div>
        </section>
    );
}
