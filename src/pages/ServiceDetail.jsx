import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, ArrowRight, Phone, Clock, FileText, Info, ShieldCheck, Globe, Building2, GraduationCap, UserCheck, Stethoscope } from 'lucide-react';

const serviceData = {
    'mosadaqa': {
        flag: '🇸🇦',
        title: 'Mosadaqa Attestation & Verification',
        subtitle: 'Saudi Arabia E-Service Portal',
        intro: 'Mosadaqa is the official e-service launched by the Saudi government to facilitate primary source verification of educational documents. The Saudi Embassy only attests documents after they have been verified by Mosadaqa. This process makes Pakistani degrees recognized by international employers and universities in KSA.',
        specialized: 'We handle the entire Mosadaqa process including account creation, document upload, and tracking until the final verified stamp is issued.',
        steps: [
            { title: 'HEC/IBCC & MOFA', desc: 'Documents must first be attested by HEC (Higher Education) or IBCC (Inter Board Corner) and MOFA Pakistan.' },
            { title: 'Online Application', desc: 'Creation of a profile on the Mosadaqa portal and selection of the appropriate embassy (Islamabad or Karachi).' },
            { title: 'Fee Payment', desc: 'Processing of the required verification fees online.' },
            { title: 'Document Upload', desc: 'Uploading high-quality scans of HEC-attested degrees and verified transcripts.' },
            { title: 'Final Authentication', desc: 'The Saudi Cultural Mission verifies the document authenticity with the issuing university.' },
        ],
        documents: [
            'Original Degree (HEC & MOFA Attested)',
            'Original Marksheet / Transcript',
            'Passport Copy (Clear)',
            'CNIC Copy',
            'Paid Fee Slip for University Verification (Saudi Culture Mission)',
            'Job Offer Letter (Chamber of Commerce & Saudi MOFA Attested)',
            'University Regular Student Letter (Bonafide)'
        ],
        importantNote: 'Mosadaqa only verifies degrees obtained as a "Regular" student. Degrees acquired through online, distance, private, or overseas learning are currently NOT eligible.'
    },
    'apostille': {
        flag: '🌐',
        title: 'MOFA Apostille Attestation',
        subtitle: 'Hague Convention Legalization',
        intro: 'An Apostille is the simplified legalization or validation of documents through a QR-coded stamp, confirming its authenticity for use in countries that are signatories to the Hague Convention of 1961. This replaces the complex and expensive embassy visit process with a single global verification.',
        specialized: 'We provide MOFA Apostille services for over 125 countries, including Italy, UK, Australia, and many more.',
        steps: [
            { title: 'Verification', desc: 'Documents must be verified by the relevant local bodies or authorities first.' },
            { title: 'MOFA Submission', desc: 'Submission to the Ministry of Foreign Affairs (MOFA) in Islamabad for Apostille stamp.' },
            { title: 'Fee Processing', desc: 'Payment of official MOFA Apostille charges.' },
            { title: 'Global Validity', desc: 'The document receives the Hague Apostille certificate, valid in all member nations.' },
        ],
        documents: [
            'Original Document (HEC/IBCC/Civil attested)',
            'Passport Copy',
            'CNIC Copy',
            'Application Form (if required)'
        ],
        importantNote: 'Apostille is ONLY for Hague Convention member countries. Non-member countries (like UAE, Saudi, Qatar) still require full Embassy Attestation.'
    },
    'wes': {
        flag: '🇨🇦',
        title: 'WES Verification (Canada & USA)',
        subtitle: 'World Education Services',
        intro: 'WES is the primary credential evaluation service for immigration and higher studies in Canada and the USA. We facilitate the "Sealed Envelope" process required by HEC and Boards to ensure your academic records reach WES securely and officially.',
        specialized: 'We manage the sealed envelope dispatch from HEC/Boards directly to WES Canada or USA.',
        steps: [
            { title: 'Reference Number', desc: 'Create a WES account and obtain your 7-digit reference number.' },
            { title: 'HEC Attestation', desc: 'Original degrees and transcripts verified by HEC.' },
            { title: 'Sealed Envelope', desc: 'Photocopies are stamped and placed in a sealed, signed envelope by HEC/Board.' },
            { title: 'Official Dispatch', desc: 'Secure courier delivery to WES in Toronto or New York.' },
        ],
        documents: [
            'Original Degrees & Transcripts',
            'WES Reference Number',
            'Active Email ID',
            'Matric & Inter Certificate Copies',
            'CNIC Copy (Color)'
        ]
    },
    'iqas': {
        flag: '🇨🇦',
        title: 'IQAS Verification (Canada)',
        subtitle: 'International Qualification Assessment',
        intro: 'IQAS provides specialized credential evaluation reports for individuals aiming for employment or immigration in Alberta, Canada. Similar to WES, it requires a verified and sealed academic packet from Pakistan.',
        specialized: 'Expert assistance in HEC/Board verification and official IQAS pouch sealing.',
        steps: [
            { title: 'File Number', desc: 'Submit an online IQAS application to receive your unique file number.' },
            { title: 'Board Verification', desc: 'Verification of Matric/Inter certificates from respective boards.' },
            { title: 'HEC Process', desc: 'Attestation of higher degrees specifically for IQAS evaluation.' },
            { title: 'Secure Package', desc: 'Preparation of the IQAS-compliant sealed envelope for dispatch.' },
        ],
        documents: [
            'IQAS File Number',
            'Original Matric/Inter Certificates',
            'Original Bachelor/Master Degrees',
            'Passport Copy',
            'Active Email'
        ]
    },
    'icas': {
        flag: '🇨🇦',
        title: 'ICAS Verification (Canada)',
        subtitle: 'International Credential Assessment',
        intro: 'ICAS of Canada evaluates credentials for immigrants and students. It is strictly required by certain professional bodies in Canada. The process involves a rigorous chain of custody for academic records from Pakistan.',
        specialized: 'Dedicated support for IBCC and HEC attestation tailored for ICAS requirements.',
        steps: [
            { title: 'Application', desc: 'Obtain an ICAS file number through their online portal.' },
            { title: 'Educational Chain', desc: 'Verification from the local Board → IBCC → MOFA.' },
            { title: 'HEC Attestation', desc: 'Higher education documents must be verified specifically for ICAS.' },
            { title: 'Courier Prep', desc: 'Official ICAS documentation and sealed records couriered to Ontario.' },
        ],
        documents: [
            'ICAS File Number',
            'Passport Size Photographs',
            'Original Educational Credentials',
            'CNIC Copy',
            'University Transcripts (HEC Attested)'
        ]
    },
    'saudi-visit-visa': {
        flag: '🇸🇦',
        title: 'Saudi Family Visit Visa',
        subtitle: 'Family Reunification Services',
        intro: 'Consultation and processing for single-entry and multiple-entry family visit visas for Saudi Arabia. This service is for Pakistani citizens whose family members (spouses, children, parents) wish to visit them in KSA.',
        specialized: 'Expert briefing on Absher requirements, Wafid medicals, and relationship document attestation.',
        steps: [
            { title: 'Visa Slip', desc: 'The sponsor in KSA provides the official visa slip/invite via Absher.' },
            { title: 'Relationship Docs', desc: 'Nikkah Nama, Birth Certs must be MOFA & Embassy attested.' },
            { title: 'Medical (Wafid)', desc: 'Applicants must visit a GAMCA center for the Wafid medical fitness report.' },
            { title: 'Submission', desc: 'Full file submission to the Saudi Embassy for visa stamping.' },
        ],
        documents: [
            'Sponsor\'s IQAMA & Passport Copy',
            'Original Passports of Applicants',
            'Attested Marriage Registration Certificate (for spouse)',
            'Attested Birth Certificates (for children)',
            'Wafid Medical Report',
            'Photographs (White Background)'
        ],
        importantNote: 'Single-entry visas are usually valid for 1 year with a 30-day stay period per visit.'
    },
    'italy-reunion': {
        flag: '🇮🇹',
        title: 'Italy Family Reunion Preparation',
        subtitle: 'Nulla Osta & File Prep',
        intro: 'Professional assistance for the "Nulla Osta" (Entry Clearance) and Italian entry visa process. Family reunification allows foreign residents in Italy to bring their family members over under legal residency.',
        specialized: 'Translation and Legalization specialists for the Italian Embassy in Islamabad.',
        steps: [
            { title: 'Nulla Osta', desc: 'Wait for the sponsor to obtain entry clearance from the SUI desk in Italy.' },
            { title: 'Document Legalization', desc: 'Nikkah Nama, Birth Certs, FRC attested by Union Council, MOFA, and Embassy.' },
            { title: 'Translation', desc: 'Official translation into Italian by embassy-approved translators.' },
            { title: 'Visa Application', desc: 'Submission of the Type D Long-Stay visa application with Nulla Osta.' },
        ],
        documents: [
            'Original Nulla Osta (Entry Clearance)',
            'Copy of Sponsor\'s Residence Permit (Permesso di Soggiorno)',
            'Original NADRA documents (Nikkah Nama, FRB/FRC)',
            'Proof of Financial Support (Bank transfers/Money orders)',
            'Health Insurance (for members over 65)',
            'Valid Travel Documents'
        ]
    },
    'police-certificate': {
        flag: '🚓',
        title: 'Police Character Certificate',
        subtitle: 'National Police Bureau / PCC',
        intro: 'Attestation of the Police Character Certificate (PCC) is mandatory for work, residency, and immigration to the UAE, Saudi Arabia, Qatar, and Canada. This document verifies your criminal record status in Pakistan.',
        specialized: 'We manage the local Khidmat Markaz procurement and subsequent MOFA/Embassy attestation.',
        steps: [
            { title: 'Issuance', desc: 'Obtain the PCC from your local District Police Office or Police Khidmat Markaz.' },
            { title: 'MOFA Attestation', desc: 'Crucial verification by the Ministry of Foreign Affairs Pakistan.' },
            { title: 'Embassy Stamp', desc: 'Final attestation by the destination country embassy (e.g., UAE/Saudi).' },
        ],
        documents: [
            'Original Police Character Certificate',
            'CNIC Copy',
            'Passport Copy',
            'Passport size Photographs'
        ],
        importantNote: 'A PCC is generally only valid for 6 months from the date of issuance.'
    },
    'mofa-attestation': {
        flag: '⚖️',
        title: 'MOFA Document Attestation',
        subtitle: 'Ministry of Foreign Affairs',
        intro: 'The Ministry of Foreign Affairs (MOFA) attestation is the final level of verification by the Government of Pakistan. It is mandatory for all documents intended for use outside the country, from birth certificates to degrees.',
        specialized: 'Same-day and next-day processing for MOFA Islamabad verification.',
        steps: [
            { title: 'Pre-Verification', desc: 'Ensure docs are verified by HEC, IBCC, or Union Council first.' },
            { title: 'Application', desc: 'Procure MOFA stamps and fill out the submission form.' },
            { title: 'Authenticity Check', desc: 'MOFA officials verify the prior stamps and issue the final QR-coded sticker.' },
        ],
        documents: [
            'Original Verified Documents',
            'Original CNIC',
            'Passport Copy',
            'Application Token'
        ]
    },
};

export default function ServiceDetail() {
    const { id } = useParams();
    const s = serviceData[id];

    if (!s) return <Navigate to="/services" replace />;

    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <Helmet>
                <title>{s.title} | One Link Attestation</title>
                <meta name="description" content={s.intro.substring(0, 155)} />
            </Helmet>

            {/* Breadcrumb */}
            <div className="container mx-auto px-4 mb-8">
                <nav className="flex text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 gap-2 items-center">
                    <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
                    <span className="text-slate-200">/</span>
                    <Link to="/services" className="hover:text-teal-600 transition-colors">Services</Link>
                    <span className="text-slate-200">/</span>
                    <span className="text-slate-900">{s.title}</span>
                </nav>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-[3rem] p-8 md:p-14 shadow-sm border border-slate-100 overflow-hidden relative">
                            {/* Flag Background Watermark */}
                            <div className="absolute -top-10 -right-10 text-[200px] opacity-[0.03] select-none pointer-events-none font-serif">
                                {s.flag}
                            </div>

                            <div className="relative z-10">
                                <div className="section-label">
                                    <span className="w-6 h-px bg-teal-600"></span>{s.subtitle}
                                </div>
                                <h1 className="text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-8 leading-tight">{s.title}</h1>
                                <p className="text-slate-500 text-xl leading-relaxed mb-12 max-w-3xl font-medium">
                                    {s.intro}
                                </p>

                                {/* Specialized Box */}
                                <div className="bg-slate-50 border-l-4 border-teal-600 p-8 rounded-r-[2rem] mb-16 flex gap-6 shadow-sm shadow-slate-200/50">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                                        <ShieldCheck className="w-6 h-6 text-teal-600" />
                                    </div>
                                    <p className="text-slate-700 font-bold text-lg leading-snug">
                                        {s.specialized}
                                    </p>
                                </div>

                                <div className="space-y-16">
                                    {/* Process */}
                                    <div>
                                        <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10 flex items-center gap-4">
                                            The Process <span className="h-px flex-grow bg-slate-100"></span>
                                        </h2>
                                        <div className="grid gap-6">
                                            {s.steps.map((step, i) => (
                                                <div key={i} className="flex gap-6 p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 group hover:border-teal-200 hover:bg-white transition-all duration-300">
                                                    <div className="w-14 h-14 bg-white shadow-sm border border-slate-200 text-teal-600 rounded-[1.5rem] flex items-center justify-center font-heading font-bold text-2xl flex-shrink-0 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all duration-300">
                                                        {i + 1}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-heading font-bold text-slate-900 text-lg mb-2 uppercase tracking-tight">{step.title}</h4>
                                                        <p className="text-sm text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Important Note */}
                                    {s.importantNote && (
                                        <div className="p-8 rounded-[2.5rem] bg-amber-50 border border-amber-100 flex gap-6">
                                            <Info className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                                            <div>
                                                <h4 className="text-amber-900 font-bold text-xs uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                                                    Important Requirement
                                                </h4>
                                                <p className="text-amber-800 text-lg font-medium leading-relaxed">{s.importantNote}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Documents Card */}
                        <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl shadow-slate-400/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                            <h3 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
                                <FileText className="w-6 h-6 text-teal-400" /> Checklist
                            </h3>
                            <ul className="space-y-5 mb-10">
                                {s.documents.map((doc, i) => (
                                    <li key={i} className="flex items-start gap-4 group">
                                        <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm font-bold text-slate-300 leading-relaxed group-hover:text-white transition-colors">{doc}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/contact" className="btn-secondary w-full py-5 text-sm uppercase tracking-widest justify-center shadow-xl shadow-teal-500/10">
                                Get a Free Quote <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </div>

                        {/* Support Box */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-teal-600" />
                            <div className="w-20 h-20 bg-slate-50 rounded-[1.8rem] flex items-center justify-center mx-auto mb-8">
                                <Phone className="w-8 h-8 text-slate-900" />
                            </div>
                            <h4 className="font-heading font-bold text-2xl text-slate-900 mb-2">Technical Help?</h4>
                            <p className="text-slate-500 text-sm font-medium mb-8 px-4 leading-relaxed">Our consultants provide expert document pre-checks via WhatsApp.</p>
                            <a href="tel:+923465337620" className="text-teal-600 font-heading font-bold text-2xl hover:text-slate-900 transition-colors">
                                +92 346 533 7620
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
