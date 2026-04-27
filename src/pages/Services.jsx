import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    Globe,
    ShieldCheck,
    FileText,
    GraduationCap,
    Stethoscope,
    BadgeCheck,
    Building2,
    ArrowRight,
    Stamp,
    PlaneTakeoff,
    UserCheck
} from 'lucide-react';

const serviceCategories = [
    {
        title: 'Embassy Attestations',
        description: 'Complete legalization from Islamabad missions.',
        services: [
            { id: 'uae', title: 'UAE Embassy', icon: PlaneTakeoff, desc: 'Dubai/UAE work & family visa legalization.' },
            { id: 'saudi-culture', title: 'Saudi Culture & Embassy', icon: ShieldCheck, desc: 'Mandatory verification for Saudi employment.' },
            { id: 'saudi-mosadaqa', title: 'Saudi Mosadaqa', icon: ShieldCheck, desc: 'Official portal verification for Saudi degrees.' },
            { id: 'hague-apostille', title: 'Hague Apostille (MOFA)', icon: Globe, desc: 'Single stamp valid in 125+ Hague member countries.' },
            { id: 'oman', title: 'Oman Embassy', icon: Building2, desc: 'Legalization for Sultanate of Oman work visas.' },
            { id: 'qatar', title: 'Qatar Embassy', icon: Building2, desc: 'Attestation for State of Qatar residency.' },
            { id: 'bahrain', title: 'Bahrain Embassy', icon: Building2, desc: 'Kingdom of Bahrain document legalization.' },
            { id: 'kuwait', title: 'Kuwait Embassy', icon: Building2, desc: 'State of Kuwait mission attestation.' },
        ]
    },
    {
        title: 'Educational & Professional',
        description: 'Verifying your academic and job credentials.',
        services: [
            { id: 'hec-attestation', title: 'HEC Degree Attestation', icon: GraduationCap, desc: 'Verification of Bachelor, Master, and PhD degrees.' },
            { id: 'ibcc-attestation', title: 'IBCC Verification', icon: FileText, desc: 'Matric and Intermediate certificate attestation.' },
            { id: 'wes-verification', title: 'WES Verification', icon: UserCheck, desc: 'Sealed envelope support for Canada & USA.' },
            { id: 'iqas-verification', title: 'IQAS Verification', icon: UserCheck, desc: 'Credential evaluation for Alberta, Canada.' },
            { id: 'icas-verification', title: 'ICAS Verification', icon: UserCheck, desc: 'International credential assessment for Canada.' },
            { id: 'mofa-attestation', title: 'MOFA General', icon: Stamp, desc: 'General Ministry of Foreign Affairs attestation.' },
        ]
    },
    {
        title: 'Medical & Legal',
        description: 'Essential character and health verifications.',
        services: [
            { id: 'wafid-medical', title: 'Wafid Medical Endorsement', icon: Stethoscope, desc: 'Mandatory health clearance for Gulf visas.' },
            { id: 'npb-pcc', title: 'National Police Bureau', icon: ShieldCheck, desc: 'Federal character certificate verification.' },
            { id: 'police-certificate', title: 'General Police Cert', icon: BadgeCheck, desc: 'Criminal record clearing for international visas.' },
            { id: 'saudi-visit-visa', title: 'Saudi Family Visit', icon: PlaneTakeoff, desc: 'Family reunification visa processing support.' },
            { id: 'italy-reunion', title: 'Italy Reunion Prep', icon: Stamp, desc: 'Nikkah Nama & FRC translation and legalization.' },
        ]
    }
];

export default function Services() {
    return (
        <div className="bg-slate-50 min-h-screen pt-32 pb-24">
            <Helmet>
                <title>Our Services | One Link Attestation Islamabad</title>
                <meta name="description" content="Explore our full range of document attestation services: UAE, Saudi Mosadaqa, Apostille, WES, HEC verification, and more from Islamabad." />
            </Helmet>

            {/* Page Header */}
            <div className="container mx-auto px-4 mb-20 text-center">
                <div className="section-label justify-center">
                    <span className="w-6 h-px bg-teal-600"></span>Our Expertise
                </div>
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-6">
                    Global Attestation<br /><span className="text-teal-600">Local Expertise</span>
                </h1>
                <p className="text-slate-500 text-xl max-w-2xl mx-auto leading-relaxed font-medium">
                    Comprehensive document legalization and consulting for professionals moving abroad. Based in the heart of Islamabad since 2012.
                </p>
            </div>

            <div className="container mx-auto px-4 space-y-24">
                {serviceCategories.map((cat, idx) => (
                    <div key={idx}>
                        <div className="flex flex-col md:flex-row items-baseline gap-4 mb-10 border-b border-slate-200 pb-4">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 uppercase tracking-tight">{cat.title}</h2>
                            <div className="h-0.5 flex-grow bg-slate-100 hidden md:block"></div>
                            <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">{cat.description}</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {cat.services.map((s) => (
                                <Link
                                    key={s.id}
                                    to={`/services/${s.id}`}
                                    className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 group flex flex-col"
                                >
                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-slate-900 group-hover:scale-110 transition-all duration-300">
                                        <s.icon className="w-7 h-7 text-slate-900 group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="font-heading font-bold text-xl text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">{s.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{s.desc}</p>
                                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-300 group-hover:text-teal-600 transition-colors mt-auto">
                                        View Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Professional Trust Bar */}
                <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center overflow-hidden relative">
                    {/* Decorative Circle */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />

                    <div className="relative z-10">
                        <h3 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Don't risk document rejection.</h3>
                        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                            Every embassy has specific submission rules. Let our consultants review your docs for free before you apply.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/contact" className="btn-secondary px-10 py-5">Request Free Check</Link>
                            <a href="tel:+923465337620" className="inline-flex items-center justify-center gap-2 border-2 border-slate-700 text-slate-400 font-bold px-10 py-5 rounded-lg hover:border-slate-500 hover:text-white transition-all">
                                Call +92-51-2726655
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
