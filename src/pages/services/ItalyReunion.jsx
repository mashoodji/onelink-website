import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    CheckCircle, ArrowRight, FileText, Globe, Info, Clock,
    Building2, Phone, Zap, ShieldCheck, HelpCircle,
    MessageSquare, CheckCircle2, Landmark, Languages
} from 'lucide-react';

export default function ItalyReunion() {
    const steps = [
        { title: 'Nulla Osta', desc: 'Sponsor in Italy must obtain the "Nulla Osta" (Entry Clearance) from the SUI desk in their local province.' },
        { title: 'Document Prep', desc: 'Nikkah Nama, FRC, and Birth Certificates must be Union Council, MOFA, and Embassy-attested.' },
        { title: 'Legal Translation', desc: 'All documents must be translated into Italian by Embassy-authorized translators.' },
        { title: 'Visa Submission', desc: 'Full file submission including Nulla Osta and translated documents to the Italian Embassy.' },
    ];

    const documents = [
        'Original Nulla Osta (Entry Clearance)',
        'Sponsor IQAMA / Permesso di Soggiorno',
        'Original NADRA Nikkah Nama (English/Urdu)',
        'NADRA Family Registration Certificate (FRC)',
        'Birth Certificates of Children',
        'Authorized Italian Translations'
    ];

    const faqs = [
        { q: 'What is Nulla Osta?', a: 'Nulla Osta is the official entry clearance certificate issued by the Italian authorities (SUI) to the sponsor living in Italy.' },
        { q: 'Is FRC mandatory?', a: 'Yes. The Family Registration Certificate (FRC) by NADRA is crucial to prove the family unit for Italian reunification.' },
        { q: 'Who can translate my documents?', a: 'Only translators recognized and authorized by the Italian Embassy in Islamabad can translate your legal documents.' },
        { q: 'How long does the visa take?', a: 'Once the file is submitted with the Nulla Osta, the visa stamping usually takes 15-30 days.' },
        { q: 'Do I need to visit the embassy?', a: 'Yes, applicants usually need to appear for an interview and biometric data collection at the embassy or designated center.' }
    ];

    const guarantees = [
        { icon: Languages, title: 'Auth Translation', desc: 'Direct coordination with authorized Italian translators for accurate legal terminology.' },
        { icon: Landmark, title: 'Embassy Expert', desc: 'Deep familiarity with the Italian Embassy Islamabad filing and appointment systems.' },
        { icon: ShieldCheck, title: 'File Integrity', desc: 'Secure handling of your NADRA documents and original Nulla Osta papers.' }
    ];

    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <Helmet>
                <title>Italy Family Reunion (Nulla Osta) Prep | One Link Islamabad</title>
                <meta name="description" content="Expert assistance for Italy family reunion visas. Nulla Osta preparation, Italian translation, and document legalization in Islamabad." />
            </Helmet>

            {/* Breadcrumb */}
            <div className="container mx-auto px-4 mb-10">
                <nav className="flex text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 gap-2 items-center">
                    <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                    <span className="text-slate-200">/</span>
                    <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
                    <span className="text-slate-200">/</span>
                    <span className="text-slate-900">Italy Family Reunion</span>
                </nav>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Main Content */}
                    <div className="lg:col-span-8">
                        <section className="mb-16">
                            <div className="section-label mb-6">
                                <span className="w-8 h-px bg-teal-600"></span>European Entry Clearance
                            </div>
                            <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-8 leading-[1.1]">
                                Italy <span className="text-teal-600">Reunion</span> Prep
                            </h1>
                            <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl mb-12">
                                Moving to Italy? We specialize in the complex Nulla Osta file preparation, legal translations, and embassy-level legalization for your family.
                            </p>

                            {/* Service Highlights */}
                            <div className="grid md:grid-cols-3 gap-4 mb-12">
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Clock className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Timeline</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">15-30 Working Days</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Building2 className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Mission</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Italian Embassy</p>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                    <Globe className="w-10 h-10 text-teal-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-slate-900 mb-1">Status</h4>
                                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">Nulla Osta Ready</p>
                                </div>
                            </div>
                        </section>

                        {/* Why Choose One Link? */}
                        <section className="mb-20">
                            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                Why One Link for Italy? <span className="h-px flex-grow bg-slate-100"></span>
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
                                The Italian Visa Path <span className="h-px flex-grow bg-slate-100"></span>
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
                                Italy Reunion FAQs <span className="h-px flex-grow bg-slate-100"></span>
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
                                <FileText className="w-6 h-6 text-teal-400" /> Italy Checklist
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
                                    <MessageSquare className="w-5 h-5" /> Start Italy Process
                                </a>
                                <Link
                                    to="/contact"
                                    className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 w-full py-5 rounded-2xl font-bold transition-all"
                                >
                                    Get Fee Schedule <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>

                        {/* Translation Note */}
                        <div className="bg-blue-50 p-10 rounded-[3rem] border border-blue-100 shadow-sm relative overflow-hidden">
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-100 rounded-full blur-2xl" />
                            <div className="flex gap-4 mb-6 relative z-10">
                                <Languages className="w-8 h-8 text-blue-600 shrink-0" />
                                <h4 className="text-blue-900 font-bold text-sm uppercase tracking-[0.2em] pt-1">Legal Translation</h4>
                            </div>
                            <p className="text-blue-800 text-lg font-medium leading-relaxed mb-6 relative z-10">
                                Documents <strong>must</strong> be translated into Italian by authorized translators. We handle the entire translation workflow.
                            </p>
                            <div className="bg-white/50 p-4 rounded-2xl border border-blue-200/50 relative z-10 text-center">
                                <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-1">One Link Advantage</p>
                                <p className="text-xs text-blue-700 font-medium font-bold text-[10px]">Direct links with official interpreters.</p>
                            </div>
                        </div>

                        {/* Support Card */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl text-center relative group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-teal-600 rounded-t-[3rem]" />
                            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110">
                                <Landmark className="w-10 h-10 text-slate-900" />
                            </div>
                            <h4 className="font-heading font-bold text-3xl text-slate-900 mb-2">European Desk</h4>
                            <p className="text-slate-500 text-base font-medium mb-10 px-4">Trusted specialists for the Italian High Commission in Islamabad.</p>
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
