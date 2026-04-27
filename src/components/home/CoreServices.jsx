import { Link } from 'react-router-dom';
import { PlaneTakeoff, ShieldCheck, Globe, GraduationCap, ArrowRight, UserCheck, Stethoscope } from 'lucide-react';

const homeServices = [
    { id: 'uae', title: 'UAE Embassy Attestation', icon: PlaneTakeoff, desc: 'Dubai & UAE work/family visa legalization and processing.' },
    { id: 'saudi-mosadaqa', title: 'Saudi Mosadaqa Portal', icon: ShieldCheck, desc: 'Official Saudi Arabia education verification and portal management.' },
    { id: 'hague-apostille', title: 'MOFA Apostille (Hague)', icon: Globe, desc: 'Single stamp legalization valid in 125+ Hague member countries.' },
    { id: 'hec-attestation', title: 'HEC Degree Attestation', icon: GraduationCap, desc: 'Verified degrees, transcripts and matric/inter certificates.' },
    { id: 'wes-verification', title: 'WES Verification Support', icon: UserCheck, desc: 'Assistance for Canada and USA credential evaluation (WES/ICAS).' },
    { id: 'wafid-medical', title: 'Wafid Medical Endorsement', icon: Stethoscope, desc: 'Mandatory medical certificate attestation for GCC visa holders.' },
];

export default function CoreServices() {
    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Decorative Wave */}
            <div className="absolute top-0 left-0 w-full h-24 bg-slate-900 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16 pt-8">
                    <div className="max-w-xl">
                        <div className="section-label">
                            <span className="w-6 h-px bg-teal-600"></span>Our Specialized Services
                        </div>
                        <h2 className="section-title">Professional Legalization <span className="text-teal-600">Solutions.</span></h2>
                    </div>
                    <Link to="/services" className="group flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-all">
                        View All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {homeServices.map((s, i) => (
                        <Link
                            key={i}
                            to={`/services/${s.id}`}
                            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-500 group flex flex-col"
                        >
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-slate-900 group-hover:rotate-6 transition-all duration-300">
                                <s.icon className="w-8 h-8 text-slate-900 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-heading font-bold text-2xl text-slate-900 mb-4 group-hover:text-teal-600 transition-colors uppercase tracking-tight">{s.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow font-medium">{s.desc}</p>
                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 group-hover:text-teal-600 transition-colors mt-auto">
                                Read Process <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Floating Expertise Card */}
                <div className="mt-20 bg-slate-900 rounded-[3rem] p-12 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl shadow-slate-900/20 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    <div className="flex items-center gap-8 relative z-10">
                        <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center border border-white/10 shrink-0">
                            <ShieldCheck className="w-10 h-10 text-teal-400" />
                        </div>
                        <div>
                            <h4 className="text-white font-heading font-bold text-2xl mb-2">Authenticated & Secure.</h4>
                            <p className="text-slate-400 text-base font-medium max-w-lg">Your original documents represent your life's work. We handle them with 12 years of professional expertise.</p>
                        </div>
                    </div>
                    <Link to="/contact" className="btn-secondary px-10 py-5 whitespace-nowrap relative z-10 group">
                        Consult an Expert <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
