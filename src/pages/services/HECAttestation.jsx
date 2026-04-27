import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    CheckCircle, ArrowRight, FileText, GraduationCap, Globe, Info,
    Clock, ExternalLink, Phone, Zap, Star, ShieldCheck, HelpCircle,
    MessageSquare, CheckCircle2, Mail
} from 'lucide-react';

export default function HECAttestation() {
    const steps = [
        { title: 'Online Registration', desc: 'Create a profile on the HEC e-portal (eservices.hec.gov.pk) and upload scans of all academic credentials.' },
        { title: 'Online Scrutiny', desc: 'The HEC team will review your application online. Once approved, you will receive an SMS/Email notification.' },
        { title: 'Payment of Fees', desc: 'Pay the attestation fee (Rs. 1000 per original, Rs. 700 per photocopy) via 1-Link.' },
        { title: 'Submission', desc: 'Choose between urgent walk-in ( Islamabad/regional offices) or courier service (TCS/Gerry\'s).' },
    ];

    const documents = [
        'Original Degrees & Transcripts',
        'Legible photocopies for HEC record',
        'Valid CNIC or Passport copy',
        'Authority Letter (if representative is applying)',
        'Equivalence Certificate (for overseas qualifications)',
        'Previous Degree Attestation (for Master/PhD)'
    ];

    const faqs = [
        { q: 'Can I get my degree attested without a transcript?', a: 'No. HEC requires the transcript/marksheet of the same degree to be presented for attestation alongside the original degree.' },
        { q: 'Is it possible to attest a photocopy?', a: 'Yes, but HEC will only attest a photocopy once the original degree has already been attested by them.' },
        { q: 'What is the "Sealed Envelope" service?', a: 'For WES (Canada/USA) or IQAS, HEC places your attested documents in an envelope, seals it, and stamps the flaps. We can manage this entire process for you.' },
        { q: 'How long is the HEC attestation valid?', a: 'HEC attestation never expires. It is a permanent verification of your academic credentials.' },
        { q: 'Do you help with HEC e-portal errors?', a: 'Yes, our specialists can help resolve profile sync issues, document rejection remarks, and payment verification errors on the HEC portal.' }
    ];

    const guarantees = [
        { icon: ShieldCheck, title: 'Verified Originals', desc: 'We handle your precious original degrees with extreme care and security.' },
        { icon: Zap, title: 'Portal Support', desc: 'Expert assistance with online profile creation and application tracking.' },
        { icon: Mail, title: 'WES Specialists', desc: 'Approved experts for sealed envelope and direct courier to WES/IQAS/ICAS.' }
    ];

    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <Helmet>
                <title>HEC Degree Attestation Services | One Link Islamabad</title>
                <meta name="description" content="Official HEC attestation guide for Pakistan university degrees. Process for eservices e-portal, fee details, and urgent walk-in appointments." />
            </Helmet>

            {/* Breadcrumb */}
            <div className="container mx-auto px-4 mb-10">
                <nav className="flex text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 gap-2 items-center">
                    <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                    <span className="text-slate-200">/</span>
                    <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
                    <span className="text-slate-200">/</span>
                    <span className="text-slate-900">HEC Degree Verification</span>
                </nav>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Main Content */}
                    <div className="lg:col-span-8">
                        <section className="mb-16">
                            <div className="section-label mb-6">
                                <span className="w-8 h-px bg-teal-600"></span>Academic Legitimacy
                            </div>
                            <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-8 leading-[1.1]">
                                HEC Degree <span className="text-teal-600">Attestation</span>
                            </h1>
                            <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl mb-12">
                                Foundation for your international dreams. We simplify the Higher Education Commission (HEC) verification process for all Pakistani university graduates.
                            </p>

                            {/* Service Highlights */}
                            <div className="grid md:grid-cols-3 gap-4 mb-12">
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Clock className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Timeline</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">3-10 Working Days</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Globe className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Validity</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Permanent</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <GraduationCap className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Level</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Bachelor to PhD</p>
                                </div>
                            </div>
                        </section>

                        {/* Portal Access Box */}
                        <section className="mb-20">
                            <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden relative group">
                                <GraduationCap className="absolute -top-10 -right-10 w-48 h-48 text-slate-200 group-hover:text-teal-50 transition-colors pointer-events-none" />
                                <div className="relative z-10 max-w-xl">
                                    <h4 className="font-heading font-bold text-slate-900 mb-4 text-2xl">Digital First Approach</h4>
                                    <p className="text-slate-500 text-lg font-medium mb-8 leading-relaxed">
                                        HEC now requires all applications to be initiated through their e-portal. We can help you navigate the document uploads and profile verification steps.
                                    </p>
                                    <a
                                        href="https://eservices.hec.gov.pk"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-teal-600 transition-all shadow-lg shadow-slate-200"
                                    >
                                        Visit HEC E-portal <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </section>

                        {/* Why One Link? */}
                        <section className="mb-20">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                Why One Link for HEC? <span className="h-px flex-grow bg-slate-100"></span>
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
                                Step-by-Step Workflow <span className="h-px flex-grow bg-slate-100"></span>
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
                                Detailed HEC FAQs <span className="h-px flex-grow bg-slate-100"></span>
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
                                <FileText className="w-6 h-6 text-teal-400" /> HEC Checklist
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
                                    Get Fee Structure <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>

                        {/* Urgent Box */}
                        <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-100 shadow-sm relative overflow-hidden">
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-100 rounded-full blur-2xl" />
                            <div className="flex gap-4 mb-6 relative z-10">
                                <Clock className="w-8 h-8 text-amber-600 shrink-0" />
                                <h4 className="text-amber-900 font-bold text-sm uppercase tracking-[0.2em] pt-1">Urgent Processing</h4>
                            </div>
                            <p className="text-amber-800 text-lg font-medium leading-relaxed mb-6 relative z-10">
                                Urgent walk-in tickets are extremely limited. We can help you secure a slot or manage the courier attestation professionally.
                            </p>
                            <div className="bg-white/50 p-4 rounded-2xl border border-amber-200/50 relative z-10 text-center">
                                <p className="text-[11px] font-bold text-amber-600 uppercase tracking-widest mb-1">Sealed Envelopes</p>
                                <p className="text-xs text-amber-700 font-medium">We provide complete WES/IQAS support including HEC sealing.</p>
                            </div>
                        </div>

                        {/* Global Trust Card */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl text-center relative group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-teal-600 rounded-t-[3rem]" />
                            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110">
                                <ShieldCheck className="w-10 h-10 text-slate-900" />
                            </div>
                            <h4 className="font-heading font-bold text-3xl text-slate-900 mb-2">Expert Hand</h4>
                            <p className="text-slate-500 text-base font-medium mb-10 px-4">Trusted by over 50,000+ graduates for HEC verifications since 2012.</p>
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
