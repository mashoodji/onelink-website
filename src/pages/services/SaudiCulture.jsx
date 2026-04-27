import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    CheckCircle, ArrowRight, FileText, ShieldCheck, Globe, Info,
    Clock, Phone, Zap, Star, ShieldAlert, HelpCircle,
    MessageSquare, CheckCircle2, AlertTriangle
} from 'lucide-react';

export default function SaudiCulture() {
    const steps = [
        { title: 'HEC & MOFA First', desc: 'Degrees must be first verified by HEC and the Ministry of Foreign Affairs (MOFA) Pakistan.' },
        { title: 'Saudi Culture Office (SACM)', desc: 'Online application to SACM Islamabad. They will email your university for verification.' },
        { title: 'University Verification', desc: 'The university must respond to SACM\'s email confirming your student status.' },
        { title: 'Saudi Embassy Stamp', desc: 'Final attestation by the Saudi Embassy in Islamabad after SACM approval.' },
    ];

    const documents = [
        'Original Degree & Transcript (HEC & MOFA Attested)',
        'University Bonafide / Regular Student Letter',
        'CNIC & Passport Copies (Clear & Colored)',
        'Job Offer Letter (Attested by Saudi Chamber & MOFA)',
        'Request Letters addressed to SACM and Embassy',
        'University Verification Fee Receipt'
    ];

    const faqs = [
        { q: 'Can private or distance learning degrees be attested?', a: 'No. The Saudi Cultural Mission (SACM) strictly only accepts degrees obtained as a regular, on-campus student.' },
        { q: 'What is the "University Bonafide" letter?', a: 'It is a letter from your university registrar confirming you were a full-time regular student, mentioning your roll number and session.' },
        { q: 'How long does university verification take?', a: 'This depends on your university. Once they reply to SACM\'s email, SACM usually approves within 3-5 working days.' },
        { q: 'Does Master\'s degree require Bachelor\'s attestation?', a: 'Yes. To attest a Master\'s degree, your Bachelor\'s degree must already have been attested by the Saudi Culture office.' },
        { q: 'Is a job contract mandatory?', a: 'Yes, for degree attestation, a valid job offer letter (Contract) attested by the Saudi Chamber of Commerce and Saudi MOFA is required.' }
    ];

    const guarantees = [
        { icon: ShieldCheck, title: 'SACM Experts', desc: 'We handle the complex SACM online portal and university follow-ups.' },
        { icon: Zap, title: 'End-to-End Chain', desc: 'From HEC to Embassy, we manage every single step for you.' },
        { icon: Star, title: '10+ Years Experience', desc: 'Proven track record with thousands of successful Saudi visa attestations.' }
    ];

    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <Helmet>
                <title>Saudi Arabia Embassy & Culture Attestation | One Link</title>
                <meta name="description" content="Expert guide for Saudi Culture (SACM) and Embassy attestation in Pakistan. Process for regular degrees, job letters, and KSA visa requirements." />
            </Helmet>

            {/* Breadcrumb */}
            <div className="container mx-auto px-4 mb-10">
                <nav className="flex text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 gap-2 items-center">
                    <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                    <span className="text-slate-200">/</span>
                    <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
                    <span className="text-slate-200">/</span>
                    <span className="text-slate-900">Saudi Arabia (SACM & Embassy)</span>
                </nav>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Main Content */}
                    <div className="lg:col-span-8">
                        <section className="mb-16">
                            <div className="section-label mb-6">
                                <span className="w-8 h-px bg-teal-600"></span>KSA Legalization Experts
                            </div>
                            <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-8 leading-[1.1]">
                                Saudi Culture & <span className="text-teal-600">Embassy</span> Attestation
                            </h1>
                            <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl mb-12">
                                Navigating the Saudi Cultural Mission (SACM) and Embassy process can be daunting. We provide a seamless, managed service for your professional career in the Kingdom.
                            </p>

                            {/* Alert Box */}
                            <div className="bg-amber-50 p-8 rounded-[2rem] border border-amber-100 flex gap-6 mb-12 shadow-sm">
                                <AlertTriangle className="w-12 h-12 text-amber-600 shrink-0" />
                                <div>
                                    <h4 className="text-amber-900 font-bold text-xl mb-2">Regular Student Status Only</h4>
                                    <p className="text-amber-800 font-medium leading-relaxed text-lg">
                                        SACM strictly only verifies degrees obtained as a <strong>regular, on-campus student</strong>. Private, distance, or overseas learning degrees are currently not accepted for attestation.
                                    </p>
                                </div>
                            </div>

                            {/* Service Highlights */}
                            <div className="grid md:grid-cols-3 gap-4 mb-12">
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Clock className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Timeline</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">15-25 Working Days</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Globe className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Validity</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Lifetime (Academic)</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <CheckCircle2 className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Verification</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Sacm & Embassy</p>
                                </div>
                            </div>
                        </section>

                        {/* Why Choose One Link? */}
                        <section className="mb-20">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                Why Trust Our Saudi Desk? <span className="h-px flex-grow bg-slate-100"></span>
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
                                The Verification Chain <span className="h-px flex-grow bg-slate-100"></span>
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
                                KSA Specific FAQs <span className="h-px flex-grow bg-slate-100"></span>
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
                                <FileText className="w-6 h-6 text-teal-400" /> Saudi Checklist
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
                                    <MessageSquare className="w-5 h-5" /> Chat with Consultant
                                </a>
                                <Link
                                    to="/contact"
                                    className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 w-full py-5 rounded-2xl font-bold transition-all"
                                >
                                    Request Fee Layout <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>

                        {/* Pricing Notice Card */}
                        <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-100 shadow-sm relative overflow-hidden">
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-100 rounded-full blur-2xl" />
                            <div className="flex gap-4 mb-6 relative z-10">
                                <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0" />
                                <h4 className="text-amber-900 font-bold text-sm uppercase tracking-[0.2em] pt-1">KSA Note</h4>
                            </div>
                            <p className="text-amber-800 text-lg font-medium leading-relaxed mb-6 relative z-10">
                                Saudi mission requirements are subject to change. Job Offer letters must be attested by the KSA Chamber of Commerce (E-Chamber).
                            </p>
                            <div className="bg-white/50 p-4 rounded-2xl border border-amber-200/50 relative z-10">
                                <p className="text-[11px] font-bold text-amber-600 uppercase tracking-widest mb-1">Mosadaqa</p>
                                <p className="text-xs text-amber-700 font-medium">We also provide support for the Saudi Mosadaqa degree cloud verification.</p>
                            </div>
                        </div>

                        {/* Support Card */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl text-center relative group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-teal-600 rounded-t-[3rem]" />
                            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110">
                                <Phone className="w-10 h-10 text-slate-900" />
                            </div>
                            <h4 className="font-heading font-bold text-3xl text-slate-900 mb-2">Saudi Desk</h4>
                            <p className="text-slate-500 text-base font-medium mb-10 px-4">Direct line to our senior consultants handling Saudi missions.</p>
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
