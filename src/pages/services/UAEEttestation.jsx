import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    CheckCircle, ArrowRight, FileText, ShieldCheck, Globe, Info,
    Clock, Download, Phone, Zap, Star, ShieldAlert, HelpCircle,
    MessageSquare, CheckCircle2
} from 'lucide-react';

export default function UAEEttestation() {
    const steps = [
        { title: 'HEC / IBCC Verification', desc: 'Degrees must be verified by HEC, while Matric/Inter certificates require IBCC verification.' },
        { title: 'MOFA Attestation', desc: 'Authentication by the Ministry of Foreign Affairs (MOFA) in Islamabad or regional offices.' },
        { title: 'UAE Embassy Stamp', desc: 'The document is submitted to the UAE Embassy/Consulate for the final legalization stamp.' },
        { title: 'Digital e-Attestation', desc: 'Since 2024, many UAE attestations are digital with a verifiable QR code.' },
    ];

    const documents = [
        'Original Degree / Certificate (HEC/IBCC verified)',
        'Original Marksheet / Transcript',
        'Color Passport Copy (Identity Page)',
        'CNIC Copy (Front & Back)',
        'Wafid Medical Report (for work visas only)',
        '2 Recent Passport size Photographs'
    ];

    const faqs = [
        { q: 'How long does the UAE attestation take?', a: 'Standard processing takes 7-10 working days, while urgent service can be completed in 3-5 days depending on the mission load.' },
        { q: 'Is physical presence required at the embassy?', a: 'No, we are authorized to process your documents. You only need to provide the originals to our Islamabad head office.' },
        { q: 'Do I need to attest my transcript as well?', a: 'Yes, for most UAE employment visas, the UAE Embassy requires the transcript to be attested along with the degree.' },
        { q: 'What is the validity of the UAE Embassy stamp?', a: 'On educational documents, the stamp is valid for a lifetime. However, for Police Certificates or Medical reports, validity is usually 3-6 months.' },
        { q: 'Can you handle Wafid Medical endorsement?', a: 'Yes, we specialize in Wafid (formerly GAMCA) medical report attestation along with the visa documents.' }
    ];

    const guarantees = [
        { icon: ShieldCheck, title: '100% Genuine Stamping', desc: 'We guarantee authentic embassy stickers verified via QR code.' },
        { icon: Zap, title: 'Fastest Turnaround', desc: 'Optimized internal workflows for the quickest possible processing.' },
        { icon: Star, title: 'Expert Consultants', desc: 'Direct access to specialists who understand embassy requirements.' }
    ];

    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <Helmet>
                <title>UAE Embassy Attestation Services | One Link Islamabad</title>
                <meta name="description" content="Complete guide to UAE Embassy attestation in Pakistan. Process for Dubai work visas, family visas, and educational document legalization." />
            </Helmet>

            {/* Breadcrumb */}
            <div className="container mx-auto px-4 mb-10">
                <nav className="flex text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 gap-2 items-center">
                    <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                    <span className="text-slate-200">/</span>
                    <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
                    <span className="text-slate-200">/</span>
                    <span className="text-slate-900">UAE Embassy Attestation</span>
                </nav>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Main Content */}
                    <div className="lg:col-span-8">
                        <section className="mb-16">
                            <div className="section-label mb-6">
                                <span className="w-8 h-px bg-teal-600"></span>Embassy Legalization Specialists
                            </div>
                            <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-8 leading-[1.1]">
                                UAE Embassy <span className="text-teal-600">Attestation</span> in Pakistan
                            </h1>
                            <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl mb-12">
                                Moving to Dubai, Abu Dhabi, or Sharjah? We provide end-to-end attestation for your educational and personal documents, ensuring a 100% success rate for your visa application.
                            </p>

                            {/* Service Highlights */}
                            <div className="grid md:grid-cols-3 gap-4 mb-12">
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Clock className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Timeline</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">7-10 Working Days</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Globe className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Validity</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Lifetime (Academic)</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <CheckCircle2 className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Mission</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Islamabad / Karachi</p>
                                </div>
                            </div>
                        </section>

                        {/* Why Choose One Link? */}
                        <section className="mb-20">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                Why Choose One Link? <span className="h-px flex-grow bg-slate-100"></span>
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
                                Professional Workflow <span className="h-px flex-grow bg-slate-100"></span>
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
                                Frequently Asked Questions <span className="h-px flex-grow bg-slate-100"></span>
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
                                <FileText className="w-6 h-6 text-teal-400" /> Document Checklist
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
                                    <MessageSquare className="w-5 h-5" /> Chat via WhatsApp
                                </a>
                                <Link
                                    to="/contact"
                                    className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 w-full py-5 rounded-2xl font-bold transition-all"
                                >
                                    Get Pricing via Email <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>

                        {/* Pricing Notice Card */}
                        <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-100 shadow-sm relative overflow-hidden">
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-100 rounded-full blur-2xl" />
                            <div className="flex gap-4 mb-6 relative z-10">
                                <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0" />
                                <h4 className="text-amber-900 font-bold text-sm uppercase tracking-[0.2em] pt-1">Processing Note</h4>
                            </div>
                            <p className="text-amber-800 text-lg font-medium leading-relaxed mb-6 relative z-10">
                                Fees vary based on document type (Educational vs. Personal) and mission location. Same-day urgent processing is available for MOFA stamps.
                            </p>
                            <div className="bg-white/50 p-4 rounded-2xl border border-amber-200/50 relative z-10">
                                <p className="text-[11px] font-bold text-amber-600 uppercase tracking-widest mb-1">Expert Tip</p>
                                <p className="text-xs text-amber-700 font-medium">Always provide high-quality 300 DPI scans for digital e-attestation stickers.</p>
                            </div>
                        </div>

                        {/* Support Card */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl text-center relative group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-teal-600 rounded-t-[3rem]" />
                            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110">
                                <Phone className="w-10 h-10 text-slate-900" />
                            </div>
                            <h4 className="font-heading font-bold text-3xl text-slate-900 mb-2">Speak to Us</h4>
                            <p className="text-slate-500 text-base font-medium mb-10 px-4">Instant document review and consulting via call or voice chat.</p>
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
