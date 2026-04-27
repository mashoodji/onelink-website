import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    CheckCircle, ArrowRight, FileText, Info, Clock, ShieldCheck,
    Phone, Zap, Star, HelpCircle, MessageSquare, CheckCircle2,
    Mail, School
} from 'lucide-react';

export default function IBCCAttestation() {
    const steps = [
        { title: 'Board Verification', desc: 'Obtain original certificates verified by your respective Board of Intermediate and Secondary Education (BISE).' },
        { title: 'Sealed Envelope', desc: 'The board will provide a verified, sealed envelope addressed specifically to IBCC.' },
        { title: 'IBCC App Filing', desc: 'Register on the IBCC online portal, fill the form, and book an appointment for submission.' },
        { title: 'Final Attestation', desc: 'Submit the BISE-verified documents and sealed envelope to IBCC for the legal stamp.' },
    ];

    const documents = [
        'Original Matric & Inter Certificates',
        'Board Verification (Sealed Envelope)',
        'Legible copies of Certificates',
        'CNIC copy of the applicant',
        'Authority Letter (if representative is applying)',
        'Passport size Photographs'
    ];

    const faqs = [
        { q: 'Do I need to verify from my Board first?', a: 'Yes. IBCC will only attest certificates that have been first verified and sealed by the respective BISE Board (e.g., FBISE, BISE Lahore).' },
        { q: 'Is the sealed envelope mandatory?', a: 'Yes, for certificate attestation, IBCC requires the original sealed envelope provided by the regional board.' },
        { q: 'Can I attest my result card?', a: 'IBCC only attests final certificates (Sanad). Provisional certificates or result cards are typically not accepted for attestation.' },
        { q: 'Does IBCC provide WES sealed envelopes?', a: 'Yes. IBCC can provide a sealed envelope for WES/IQAS/ICAS. We can manage this entire process for you.' },
        { q: 'What is the "QR Code" verification?', a: 'Modern IBCC attestations include a QR code for instant digital verification by foreign embassies and universities.' }
    ];

    const guarantees = [
        { icon: School, title: 'Board Experts', desc: 'We handle the coordination with all BISE boards across Pakistan.' },
        { icon: Zap, title: 'Portal Filing', desc: 'Hassle-free online application and appointment booking on the IBCC portal.' },
        { icon: Mail, title: 'Global Delivery', desc: 'Support for direct delivery to WES, IQAS, and international evaluation bodies.' }
    ];

    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <Helmet>
                <title>IBCC Attestation Services | One Link Islamabad</title>
                <meta name="description" content="Guide for IBCC attestation of Matric and Intermediate certificates in Pakistan. Verification process for BISE boards and foreign education requirements." />
            </Helmet>

            {/* Breadcrumb */}
            <div className="container mx-auto px-4 mb-10">
                <nav className="flex text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 gap-2 items-center">
                    <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                    <span className="text-slate-200">/</span>
                    <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
                    <span className="text-slate-200">/</span>
                    <span className="text-slate-900">IBCC Certificate Verification</span>
                </nav>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Main Content */}
                    <div className="lg:col-span-8">
                        <section className="mb-16">
                            <div className="section-label mb-6">
                                <span className="w-8 h-px bg-teal-600"></span>School Certificate Legalization
                            </div>
                            <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-8 leading-[1.1]">
                                IBCC <span className="text-teal-600">Attestation</span> Services
                            </h1>
                            <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl mb-12">
                                The Inter Board Committee of Chairmen (IBCC) verification is mandatory for all Matric and Intermediate students planning to study or work abroad.
                            </p>

                            {/* Service Highlights */}
                            <div className="grid md:grid-cols-3 gap-4 mb-12">
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Clock className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Timeline</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">5-12 Working Days</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <ShieldCheck className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Validity</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Permanent</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <School className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Level</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">SSC & HSSC</p>
                                </div>
                            </div>
                        </section>

                        {/* Why Choose One Link? */}
                        <section className="mb-20">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                Why Trust One Link for IBCC? <span className="h-px flex-grow bg-slate-100"></span>
                            </h2>
                            <div className="grid md:grid-cols-3 gap-8">
                                {guarantees.map((item, i) => (
                                    <div key={i} className="flex flex-col gap-4">
                                        <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center">
                                            <item.icon className="w-6 h-6 text-teal-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                                            <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Process Section */}
                        <section className="mb-20">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                The IBCC Workflow <span className="h-px flex-grow bg-slate-100"></span>
                            </h2>
                            <div className="space-y-6">
                                {steps.map((step, i) => (
                                    <div key={i} className="flex gap-6 p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 group hover:border-teal-200 hover:bg-white transition-all duration-500 shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-24 h-full bg-slate-100/50 -skew-x-12 translate-x-12 group-hover:bg-teal-50 transition-colors" />
                                        <div className="w-14 h-14 bg-white shadow-sm border border-slate-200 text-teal-600 rounded-2xl flex items-center justify-center font-heading font-bold text-2xl shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-all relative z-10">
                                            {i + 1}
                                        </div>
                                        <div className="relative z-10">
                                            <h4 className="font-heading font-bold text-slate-900 text-xl mb-2">{step.title}</h4>
                                            <p className="text-slate-500 leading-relaxed font-medium text-lg">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Extended FAQs */}
                        <section>
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                Detailed IBCC FAQs <span className="h-px flex-grow bg-slate-100"></span>
                            </h2>
                            <div className="space-y-4">
                                {faqs.map((faq, i) => (
                                    <div key={i} className="group border border-slate-100 rounded-[2rem] p-8 md:p-10 hover:border-teal-200 hover:shadow-xl transition-all bg-white relative">
                                        <div className="flex gap-6 items-start">
                                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-teal-50 transition-colors">
                                                <HelpCircle className="w-5 h-5 text-slate-400 group-hover:text-teal-600" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 mb-4 text-xl leading-snug">{faq.q}</h4>
                                                <p className="text-slate-500 font-medium leading-[1.8] text-lg">{faq.a}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8">

                        {/* Checklist Card */}
                        <div className="bg-slate-950 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                            <h3 className="text-2xl font-heading font-bold mb-10 flex items-center gap-3 text-white">
                                <FileText className="w-6 h-6 text-teal-400" /> IBCC Checklist
                            </h3>
                            <ul className="space-y-6 mb-10">
                                {documents.map((doc, i) => (
                                    <li key={i} className="flex items-start gap-4 group">
                                        <CheckCircle className="w-5 h-5 text-teal-500 shrink-0 mt-1 transition-transform group-hover:scale-110" />
                                        <span className="text-sm font-bold text-slate-300 leading-relaxed group-hover:text-white transition-colors">{doc}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <a
                                    href="https://wa.me/923465337620"
                                    className="flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-500 text-white w-full py-5 rounded-2xl font-bold transition-all shadow-lg shadow-teal-900/40"
                                >
                                    <MessageSquare className="w-5 h-5" /> Portal Assistance
                                </a>
                                <Link
                                    to="/contact"
                                    className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 w-full py-5 rounded-2xl font-bold transition-all"
                                >
                                    Discuss Your Case <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>

                        {/* WES Support Card */}
                        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-200 shadow-sm relative overflow-hidden">
                            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-slate-200 rounded-full blur-2xl" />
                            <div className="flex gap-4 mb-6 relative z-10">
                                <Mail className="w-8 h-8 text-teal-600 shrink-0" />
                                <h4 className="text-slate-900 font-bold text-sm uppercase tracking-[0.2em] pt-1">WES / IQAS Service</h4>
                            </div>
                            <p className="text-slate-600 text-lg font-medium leading-relaxed mb-6 relative z-10">
                                Need your school certificates sent to Canada or USA? We manage the IBCC sealed envelope and direct courier service.
                            </p>
                            <div className="bg-white/80 p-4 rounded-2xl border border-slate-200 relative z-10 text-center">
                                <p className="text-[11px] font-bold text-teal-600 uppercase tracking-widest mb-1">Global Coverage</p>
                                <p className="text-xs text-slate-500 font-bold">WES • IQAS • ICAS • ICES</p>
                            </div>
                        </div>

                        {/* Support Card */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl text-center relative group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-teal-600 rounded-t-[3rem]" />
                            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110">
                                <Phone className="w-10 h-10 text-slate-900" />
                            </div>
                            <h4 className="font-heading font-bold text-3xl text-slate-900 mb-2">IBCC Desk</h4>
                            <p className="text-slate-500 text-base font-medium mb-10 px-4">Direct assistance for all regional boards and IBCC offices.</p>
                            <a href="tel:+923465337620" className="text-teal-600 font-heading font-bold text-2xl block hover:text-slate-900 transition-colors">
                                +92 346 533 7620
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
