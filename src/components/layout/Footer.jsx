import { Link } from 'react-router-dom';
import {
    Phone, Mail, MapPin, Globe, Facebook, Linkedin, Twitter,
    ArrowUpRight, ShieldCheck, Zap, Award, CheckCircle2, MessageSquare,
    Instagram
} from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const serviceLinks = [
        { name: 'UAE Attestation', path: '/services/uae' },
        { name: 'Saudi Culture', path: '/services/saudi-culture' },
        { name: 'Hague Apostille', path: '/services/hague-apostille' },
        { name: 'WES Verification', path: '/services/wes-verification' },
        { name: 'Police Certificate', path: '/services/police-certificate' },
    ];

    const quickLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Our Services', path: '/services' },
        { name: 'Latest Blog', path: '/blog' },
        { name: 'FAQs', path: '/faq' },
        { name: 'Contact Info', path: '/contact' },
    ];

    const certifications = [
        { icon: ShieldCheck, text: 'MOFA Authorized' },
        { icon: Award, text: 'ISO 9001 Certified' },
        { icon: CheckCircle2, text: 'Govt. Approved' },
    ];

    return (
        <footer className="bg-slate-950 text-slate-400 font-medium">
            {/* Pre-Footer CTA Section */}
            <div className="relative border-b border-slate-900/50">
                <div className="container mx-auto px-4 py-16">
                    <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
                        {/* Decorative background circle */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />

                        <div className="max-w-2xl text-center md:text-left relative z-10">
                            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4 leading-tight">
                                Ready to start your <br />attestation process?
                            </h2>
                            <p className="text-teal-50/80 text-lg md:text-xl font-medium">
                                Our consultants are available online to provide a free document pre-check today.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 shrink-0 relative z-10 w-full md:w-auto">
                            <a
                                href="https://wa.me/923465337620"
                                className="bg-white text-teal-700 px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-teal-50 transition-all hover:scale-105 shadow-xl"
                            >
                                <MessageSquare className="w-5 h-5" /> WhatsApp US
                            </a>
                            <Link
                                to="/contact"
                                className="bg-slate-900/40 text-white backdrop-blur-md px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900/60 transition-all border border-white/10"
                            >
                                Get a Free Quote <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pt-24 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">

                    {/* Column 1: Brand & Bio */}
                    <div className="lg:col-span-4">
                        <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
                            <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center group-hover:bg-white transition-all duration-500 shadow-lg shadow-teal-900/20">
                                <Globe className="w-7 h-7 text-white group-hover:text-teal-600 transition-colors" />
                            </div>
                            <div>
                                <div className="font-heading font-bold text-2xl text-white leading-none tracking-tight">ONE LINK</div>
                                <div className="text-[10px] text-teal-600 tracking-[0.25em] font-extrabold uppercase mt-1">Professional Services</div>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-base leading-relaxed mb-10 max-w-sm font-medium">
                            Pakistan's most trusted partner for international document legalization since 2012. We bridge the gap between you and world-class opportunities.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            {[
                                { icon: Facebook, label: 'Facebook' },
                                { icon: Instagram, label: 'Instagram' },
                                { icon: Twitter, label: 'Twitter' },
                                { icon: Linkedin, label: 'LinkedIn' }
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href="#"
                                    className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 flex items-center justify-center hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="lg:col-span-2">
                        <h4 className="font-heading font-bold text-lg text-white mb-8 relative inline-block">
                            Business
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-teal-600 rounded-full"></span>
                        </h4>
                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-slate-400 hover:text-teal-500 transition-all flex items-center group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-teal-500 transition-colors mr-3"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Major Services */}
                    <div className="lg:col-span-3">
                        <h4 className="font-heading font-bold text-lg text-white mb-8 relative inline-block">
                            Top Services
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-teal-600 rounded-full"></span>
                        </h4>
                        <ul className="space-y-4">
                            {serviceLinks.map((service) => (
                                <li key={service.name}>
                                    <Link to={service.path} className="text-slate-400 hover:text-teal-500 transition-all flex items-center group">
                                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-800 group-hover:text-teal-500 mr-2 transition-colors" />
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="lg:col-span-3">
                        <h4 className="font-heading font-bold text-lg text-white mb-8 relative inline-block">
                            Our Office
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-teal-600 rounded-full"></span>
                        </h4>
                        <div className="space-y-8">
                                <a 
                                    href="https://www.google.com/maps/dir/?api=1&destination=Irshad+Arcade+Aabpara+Market+Islamabad&destination_place_id=ChIJcwOIBN6/3zgR1tF9e6AT-8A"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-start gap-4 group hover:bg-white/5 p-2 -m-2 rounded-2xl transition-all"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 group-hover:border-teal-500 transition-colors">
                                        <MapPin className="w-5 h-5 text-teal-600" />
                                    </div>
                                    <div>
                                        <address className="not-italic text-sm font-bold text-slate-300 leading-relaxed mb-1">
                                            Islamabad HQ
                                        </address>
                                        <p className="text-xs text-slate-500 font-medium">
                                            M-09, Meezanine Floor, Irshad Arcade, Aabpara Market, Islamabad.
                                        </p>
                                    </div>
                                </a>

                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 group-hover:border-teal-500 transition-colors">
                                    <Phone className="w-5 h-5 text-teal-600" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-slate-300 mb-1">24/7 Support</div>
                                    <a href="tel:+923465337620" className="text-lg font-heading font-bold text-white hover:text-teal-500 transition-colors">
                                        +92 346 533 7620
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Certifications Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 border-t border-b border-slate-900 mb-12">
                    {certifications.map((item, i) => (
                        <div key={i} className="flex items-center gap-4 justify-center sm:justify-start">
                            <item.icon className="w-8 h-8 text-slate-800" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-600">{item.text}</span>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-[12px] font-medium text-slate-600">
                        &copy; {currentYear} ONE LINK Islamabad. Expertly crafted for professional mobility.
                    </div>
                    <div className="flex items-center gap-10">
                        <Link to="/privacy" className="text-[12px] font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors">Privacy</Link>
                        <Link to="/terms" className="text-[12px] font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors">Terms</Link>
                        <Link to="/sitemap" className="text-[12px] font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
