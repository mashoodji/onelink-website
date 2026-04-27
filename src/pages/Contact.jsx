import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, ExternalLink, MessageCircle, ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const schema = z.object({
    name: z.string().min(2, 'Please enter your full name'),
    email: z.string().email('Please enter a valid email'),
    phone: z.string().min(10, 'Please enter a valid phone number'),
    service: z.string().min(1, 'Please select a service'),
    message: z.string().min(10, 'Please describe your request (min 10 chars)'),
});

const faqs = [
    {
        q: 'How do I know if I need attestation or an Apostille?',
        a: 'If the destination country is a member of the Hague Convention (like Italy, UK, Australia), you usually only need a MOFA Apostille. If it\'s a non-Hague country (like Saudi Arabia, UAE, Qatar), you need full embassy attestation. We check your destination for you for free.',
    },
    {
        q: 'What is the "Regular" degree requirement for Saudi Mosadaqa?',
        a: 'The Saudi Arabian government only verifies degrees obtained through physical, on-campus attendance. Private/External or Distance learning degrees from Pakistan are currently not processed through the Mosadaqa portal.',
    },
    {
        q: 'How long does the UAE Embassy attestation take?',
        a: 'Generally, it takes 5-7 working days from the moment we receive your documents in Islamabad. We also offer express processing for urgent cases.',
    },
    {
        q: 'Can I send my original documents via courier?',
        a: 'Yes. Most of our clients from Karachi, Lahore, and other cities use TCS or Leopard courier to send documents to our Aabpara Market office. We handle them with 100% security and courier them back once attested.',
    },
    {
        q: 'Is Wafid medical endorsement mandatory?',
        a: 'Yes, for most UAE and Saudi work visas, your medical fitness certificate must be endorsed via the Wafid system. We handle this endorsement alongside your educational document attestation.',
    },
    {
        q: 'Does One Link handle HEC and IBCC directly?',
        a: 'Yes. We assist in the entire chain. We handle the submission and collection from HEC and IBCC in Islamabad, including the sealed envelope process for WES/Canada immigration.',
    },
];

export default function Contact() {
    const [success, setSuccess] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);
    const location = useLocation();
    const defaultService = new URLSearchParams(location.search).get('service') || '';

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(schema),
        defaultValues: { service: defaultService },
    });

    const onSubmit = async (data) => {
        await new Promise(r => setTimeout(r, 1500));
        console.log(data);
        setSuccess(true);
        reset();
        setTimeout(() => setSuccess(false), 8000);
    };

    const inputClass = (hasError) => clsx(
        'w-full px-5 py-4 rounded-2xl border text-sm font-medium transition-all outline-none bg-slate-50 focus:bg-white',
        hasError ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/5'
    );

    return (
        <div className="bg-slate-50 min-h-screen pt-32 pb-24">
            <Helmet>
                <title>Contact Us | One Link Attestation Islamabad</title>
                <meta name="description" content="Contact One Link for fast, professional document attestation. Office M-09 Irshad Arcade, Aabpara Market, Islamabad. Call +92 346 533 7620." />
            </Helmet>

            {/* Header */}
            <div className="container mx-auto px-4 text-center mb-16 max-w-2xl">
                <div className="section-label justify-center">
                    <span className="w-6 h-px bg-teal-600"></span>Connect With Us
                </div>
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-6 leading-tight">
                    Start Your <br /><span className="text-teal-600">Application.</span>
                </h1>
                <p className="text-slate-500 text-xl font-medium leading-relaxed">Reach out for a free document evaluation or quote. We respond within minutes during business hours.</p>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">

                    {/* Info Sidebar */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm">
                            <h3 className="font-heading font-bold text-2xl text-slate-900 mb-8">Office Details</h3>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-slate-900 shadow-inner"><Phone className="w-5 h-5" /></div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Call/WhatsApp</p>
                                        <p className="font-bold text-slate-700">+92 346 533 7620</p>
                                        <p className="font-bold text-slate-700">+92 51 2726655</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-slate-900 shadow-inner"><Mail className="w-5 h-5" /></div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email Support</p>
                                        <p className="font-bold text-slate-700">one.link.sp@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-slate-900 shadow-inner"><MapPin className="w-5 h-5" /></div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Our Location</p>
                                        <p className="font-bold text-slate-700 leading-tight">M-09, Irshad Arcade, Aabpara Market, Islamabad.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Hub Map */}
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
                            <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center px-6">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aabpara Branch</span>
                                <a href="https://www.google.com/maps/dir/?api=1&destination=Irshad+Arcade+Aabpara+Market+Islamabad&destination_place_id=ChIJcwOIBN6/3zgR1tF9e6AT-8A" target="_blank" rel="noreferrer" className="text-teal-600 flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest hover:underline">
                                    Get Directions <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                            <div className="relative group">
                                <iframe
                                    title="One Link Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.67389803273!2d73.0789!3d33.7225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd118a80373%3A0xc0fb13a07b7dd1d6!2sIrshad+Arcade!5e0!3m2!1sen!2spk!4v1"
                                    width="100%" height="250" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                                <a 
                                    href="https://www.google.com/maps/dir/?api=1&destination=Irshad+Arcade+Aabpara+Market+Islamabad&destination_place_id=ChIJcwOIBN6/3zgR1tF9e6AT-8A" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="absolute inset-0 bg-slate-900/0 hover:bg-slate-900/20 transition-all flex items-center justify-center opacity-0 hover:opacity-100 group"
                                >
                                    <span className="bg-white text-slate-900 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl flex items-center gap-2">
                                        View Directions <MapPin className="w-3 h-3 text-teal-600" />
                                    </span>
                                </a>
                            </div>
                        </div>

                        <a href="https://wa.me/923465337620" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-6 rounded-[2.5rem] shadow-xl shadow-green-500/20 transition-all hover:-translate-y-1">
                            <MessageCircle className="w-6 h-6" /> Chat on WhatsApp
                        </a>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-sm border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

                            <h2 className="font-heading font-bold text-3xl text-slate-900 mb-2">Request an Evaluation</h2>
                            <p className="text-slate-400 font-medium mb-10">Fill out the form below and one of our consultants will call you back with a custom plan.</p>

                            {success && (
                                <div className="mb-10 p-8 bg-teal-50 border border-teal-100 text-teal-900 rounded-[2.5rem] flex items-center gap-5 animate-in fade-in slide-in-from-top-4 duration-500">
                                    <CheckCircle className="w-10 h-10 text-teal-600 flex-shrink-0" />
                                    <div className="font-bold text-lg">Message sent successfully! We will contact you shortly.</div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-3">Full Name</label>
                                    <input {...register('name')} className={inputClass(errors.name)} placeholder="John Doe" />
                                    {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-1 ml-3">{errors.name.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-3">Email Address</label>
                                    <input {...register('email')} className={inputClass(errors.email)} placeholder="john@example.com" />
                                    {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-1 ml-3">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-3">Phone Number</label>
                                    <input {...register('phone')} className={inputClass(errors.phone)} placeholder="03XXXXXXXXX" />
                                    {errors.phone && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-1 ml-3">{errors.phone.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-3">Service Type</label>
                                    <select {...register('service')} className={inputClass(errors.service)}>
                                        <option value="">Select Service...</option>
                                        <option value="uae">UAE / Wafid Attestation</option>
                                        <option value="mosadaqa">Saudi Mosadaqa Portal</option>
                                        <option value="apostille">MOFA Apostille</option>
                                        <option value="educational">HEC/IBCC Degree Attestation</option>
                                        <option value="wes">WES / Canada Verification</option>
                                        <option value="italy">Italy Family Reunion</option>
                                    </select>
                                    {errors.service && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-1 ml-3">{errors.service.message}</p>}
                                </div>
                                <div className="sm:col-span-2 space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-3">Request Details</label>
                                    <textarea {...register('message')} rows={5} className={inputClass(errors.message)} placeholder="Tell us about your documents..."></textarea>
                                    {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-1 ml-3">{errors.message.message}</p>}
                                </div>
                                <button type="submit" disabled={isSubmitting} className="sm:col-span-2 btn-primary py-6 text-sm uppercase tracking-[0.2em] font-bold disabled:opacity-50 shadow-xl shadow-teal-600/10">
                                    {isSubmitting ? 'Sending Request...' : 'Send Message Now'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-32 max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="section-label justify-center">
                            <span className="w-6 h-px bg-teal-600"></span>Common Inquiries
                        </div>
                        <h2 className="text-4xl font-heading font-bold text-slate-900">Frequently Asked Questions</h2>
                    </div>

                    <div className="grid gap-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden transition-all shadow-sm">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between px-8 py-6 text-left"
                                >
                                    <span className="font-heading font-bold text-slate-900">{faq.q}</span>
                                    <div className={clsx(
                                        'w-6 h-6 rounded-full flex items-center justify-center transition-all',
                                        openFaq === i ? 'bg-teal-600 text-white rotate-180' : 'bg-slate-50 text-slate-400'
                                    )}>
                                        <ChevronDown className="w-3.5 h-3.5" />
                                    </div>
                                </button>
                                <div className={clsx(
                                    'px-8 overflow-hidden transition-all duration-300',
                                    openFaq === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'
                                )}>
                                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
