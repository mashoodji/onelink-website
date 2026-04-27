import { Star, Quote, User } from 'lucide-react';

export default function Testimonials() {
    const reviews = [
        {
            name: 'Ahmad Raza',
            meta: 'Dubai Work Visa Applicant',
            content: 'One Link handled my entire UAE attestation including Wafid medical. I was worried about my degree being rejected, but their pre-check was perfect. Highly professional service in Islamabad.',
            rating: 5
        },
        {
            name: 'Sana Khan',
            meta: 'Saudi Family Visit Visa',
            content: 'The Mosadaqa portal was very confusing for me. One Link took over the entire process and got my documents verified in just 10 days. The best consultancy near Aabpara Market.',
            rating: 5
        },
        {
            name: 'Usman Ali',
            meta: 'Masters Student (Italy)',
            content: 'Outstanding experience for my Italy family reunion case. They translated my documents to Italian and handled the legalization with zero errors. Saved me a lot of stress.',
            rating: 5
        }
    ];

    return (
        <section className="py-24 bg-slate-900 overflow-hidden relative">
            {/* Texture & Orbs */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                <div className="text-center max-w-2xl mx-auto mb-20">
                    <div className="section-label justify-center">
                        <span className="w-6 h-px bg-teal-500"></span>Client Success
                    </div>
                    <h2 className="section-title text-white mb-6 leading-tight">Real Results from <br /><span className="text-teal-500">Real Applicants.</span></h2>
                    <p className="text-slate-400 font-medium leading-relaxed">Hear from professionals and families who successfully moved abroad with our attestation assistance.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((r, i) => (
                        <div key={i} className="bg-slate-800/40 backdrop-blur-sm p-10 rounded-[3rem] border border-white/5 flex flex-col relative group hover:border-teal-500/30 transition-all duration-500">
                            <Quote className="absolute top-10 right-10 w-12 h-12 text-white/5 group-hover:text-teal-500/10 transition-colors" />

                            <div className="flex gap-1 mb-8">
                                {[...Array(r.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-teal-500 text-teal-500" />
                                ))}
                            </div>

                            <p className="text-slate-300 leading-relaxed italic mb-12 flex-grow font-medium text-lg">
                                "{r.content}"
                            </p>

                            <div className="flex items-center gap-6 pt-8 border-t border-white/5">
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                                    <User className="w-7 h-7" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-white text-lg tracking-tight">{r.name}</h4>
                                    <p className="text-[10px] font-bold text-teal-500 uppercase tracking-widest">{r.meta}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
