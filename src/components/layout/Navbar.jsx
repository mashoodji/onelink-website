import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Globe, ShieldCheck, GraduationCap, Building2, UserCheck, Stethoscope } from 'lucide-react';
import clsx from 'clsx';

const services = [
    { id: 'uae', title: 'UAE Attestation', icon: Globe },
    { id: 'saudi-culture', title: 'Saudi Culture', icon: ShieldCheck },
    { id: 'saudi-mosadaqa', title: 'Saudi Mosadaqa', icon: ShieldCheck },
    { id: 'hague-apostille', title: 'Hague Apostille', icon: GraduationCap },
    { id: 'hec-attestation', title: 'HEC Verification', icon: Building2 },
    { id: 'wes-verification', title: 'WES Verification', icon: UserCheck },
    { id: 'italy-reunion', title: 'Italy Reunion', icon: Globe },
    { id: 'police-certificate', title: 'Police Character', icon: ShieldCheck },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setShowDropdown(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services', dropdown: true },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    // Logic to determine if navbar should be "dark mode UI" (white text) or "light mode UI" (slate text)
    const isTransparent = isHome && !isScrolled;

    return (
        <>
            <nav className={clsx(
                'fixed w-full z-50 transition-all duration-500',
                isScrolled ? 'top-0' : 'top-0'
            )}>
                {/* Top Utility Bar */}
                <div className={clsx(
                    'transition-all duration-500 overflow-hidden bg-slate-900 border-b border-white/5',
                    isTransparent ? 'h-10 opacity-100' : 'h-0 opacity-0'
                )}>
                    <div className="container mx-auto px-4 h-full flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        <div className="flex gap-8">
                            <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-teal-500" /> +92-51-2726655</span>
                            <span className="flex items-center gap-2 hidden sm:flex"><Mail className="w-3.5 h-3.5 text-teal-500" /> info@onelink.com</span>
                        </div>
                        <span className="hidden md:flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-teal-500" /> Aabpara Market, Islamabad</span>
                    </div>
                </div>

                {/* Main Header */}
                <div className={clsx(
                    'transition-all duration-500 border-b',
                    isTransparent
                        ? 'bg-transparent border-transparent py-5'
                        : 'bg-white/95 backdrop-blur-xl border-slate-100 py-3 shadow-md'
                )}>
                    <div className="container mx-auto px-4 flex items-center justify-between">
                        <Link to="/" className="flex flex-col">
                            <span className={clsx(
                                'text-2xl font-heading font-bold leading-none tracking-tight transition-colors',
                                isTransparent ? 'text-white' : 'text-slate-900'
                            )}>ONE<span className="text-teal-500">LINK</span></span>
                            <span className={clsx(
                                'text-[8px] font-bold uppercase tracking-[0.3em] mt-1 transition-colors',
                                isTransparent ? 'text-slate-500' : 'text-slate-400'
                            )}>Attestation Services</span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative group py-2"
                                    onMouseEnter={() => link.dropdown && setShowDropdown(true)}
                                    onMouseLeave={() => link.dropdown && setShowDropdown(false)}
                                >
                                    <NavLink
                                        to={link.path}
                                        className={({ isActive }) => clsx(
                                            'text-[12px] font-bold uppercase tracking-widest transition-all flex items-center gap-1.5',
                                            isTransparent
                                                ? (isActive ? 'text-teal-400' : 'text-white hover:text-teal-400')
                                                : (isActive ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600')
                                        )}
                                    >
                                        {link.name}
                                        {link.dropdown && <ChevronDown className={clsx('w-3 h-3 transition-transform', showDropdown && 'rotate-180')} />}
                                    </NavLink>

                                    {/* Dropdown Menu */}
                                    {link.dropdown && (
                                        <div className={clsx(
                                            'absolute top-full left-1/2 -translate-x-1/2 w-[480px] bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 transition-all duration-300 grid grid-cols-2 gap-4 origin-top z-[60]',
                                            showDropdown ? 'opacity-100 scale-100 translate-y-2' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                                        )}>
                                            {/* Bridge to prevent closing */}
                                            <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" />
                                            {services.map((s) => (
                                                <Link
                                                    key={s.id}
                                                    to={`/services/${s.id}`}
                                                    className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-all group/item"
                                                >
                                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover/item:bg-teal-600 group-hover/item:text-white transition-all">
                                                        <s.icon className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-0.5">{s.title}</p>
                                                        <p className="text-[10px] text-slate-400 font-medium whitespace-nowrap">Verified Processing</p>
                                                    </div>
                                                </Link>
                                            ))}
                                            <Link to="/services" className="col-span-2 mt-4 py-3 bg-slate-900 text-white rounded-xl text-center text-[10px] font-bold uppercase tracking-widest hover:bg-teal-600 transition-all">
                                                Explore All Services
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ))}
                            <Link to="/contact" className={clsx(
                                'px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all',
                                isTransparent
                                    ? 'bg-white text-slate-900 hover:bg-teal-500 hover:text-white shadow-xl shadow-teal-500/20'
                                    : 'bg-slate-900 text-white hover:bg-teal-600'
                            )}>Get Started</Link>
                        </div>

                        <button className={clsx(
                            'lg:hidden p-2 rounded-lg transition-colors',
                            isTransparent ? 'text-white bg-white/10' : 'text-slate-900 bg-slate-50'
                        )} onClick={() => setIsOpen(!isOpen)}>
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Nav Overlay */}
            <div className={clsx(
                'fixed inset-0 z-[60] bg-white lg:hidden transition-all duration-500 ease-in-out px-6 pt-24 overflow-y-auto',
                isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            )}>
                <button className="absolute top-6 right-6 p-2 bg-slate-50 rounded-xl text-slate-900" onClick={() => setIsOpen(false)}>
                    <X className="w-6 h-6" />
                </button>

                <div className="space-y-2 pb-12">
                    {navLinks.map((link) => (
                        <div key={link.name} className="border-b border-slate-50 last:border-0">
                            {link.dropdown ? (
                                <>
                                    <button
                                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                        className="w-full flex items-center justify-between py-5 text-2xl font-heading font-bold text-slate-800"
                                    >
                                        <span>{link.name}</span>
                                        <ChevronDown className={clsx(
                                            'w-6 h-6 transition-transform duration-300',
                                            mobileServicesOpen ? 'rotate-180 text-teal-600' : 'text-slate-300'
                                        )} />
                                    </button>
                                    <div className={clsx(
                                        'grid grid-cols-1 gap-3 overflow-hidden transition-all duration-300',
                                        mobileServicesOpen ? 'max-h-[1000px] opacity-100 mb-6' : 'max-h-0 opacity-0'
                                    )}>
                                        {services.map((s) => (
                                            <Link
                                                key={s.id}
                                                to={`/services/${s.id}`}
                                                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 active:bg-slate-100 transition-all border border-transparent active:border-teal-100"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-teal-600 shadow-sm">
                                                    <s.icon className="w-6 h-6" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[13px] font-bold text-slate-800 uppercase tracking-wider mb-0.5">{s.title}</p>
                                                    <p className="text-[10px] text-slate-400 font-medium">Official Documentation Hub</p>
                                                </div>
                                            </Link>
                                        ))}
                                        <Link
                                            to="/services"
                                            className="mt-2 py-4 bg-slate-900 text-white rounded-2xl text-center text-[11px] font-bold uppercase tracking-widest active:bg-teal-600 transition-all"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Explore All Services
                                        </Link>
                                    </div>
                                </>
                            ) : (
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) => clsx(
                                        'text-2xl font-heading font-bold block py-5 transition-colors',
                                        isActive ? 'text-teal-600' : 'text-slate-800 active:text-teal-600'
                                    )}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </NavLink>
                            )}
                        </div>
                    ))}
                    <div className="pt-10">
                        <Link
                            to="/contact"
                            className="block w-full py-5 bg-teal-600 text-white rounded-2xl text-center text-sm font-bold uppercase tracking-widest shadow-xl shadow-teal-500/20 active:scale-[0.98] transition-all"
                            onClick={() => setIsOpen(false)}
                        >
                            Request Free Consultation
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
