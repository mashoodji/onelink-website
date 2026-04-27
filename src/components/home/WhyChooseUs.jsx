import { BadgeCheck, Target, Zap, Clock } from 'lucide-react';

export default function WhyChooseUs() {
    const features = [
        {
            icon: BadgeCheck,
            title: 'Expert Precision',
            desc: 'We know the exact requirements for every embassy, ensuring your documents pass the first time.'
        },
        {
            icon: Target,
            title: 'Secure Handling',
            desc: 'Since 2012, we have processed 10k+ documents with a perfect original security record.'
        },
        {
            icon: Zap,
            title: 'Fast Turnaround',
            desc: 'Direct interaction with MOFA and embassies in Islamabad allows for record-breaking processing speeds.'
        },
        {
            icon: Clock,
            title: 'Real-time Tracking',
            desc: 'Stay informed at every stage with our digital status updates and direct agent communication.'
        }
    ];

    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-800/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-12 gap-16 items-center">

                    {/* Content */}
                    <div className="lg:col-span-5">
                        <div className="section-label">
                            <span className="w-6 h-px bg-teal-500"></span>The One Link Advantage
                        </div>
                        <h2 className="section-title text-white mb-8 leading-tight">Why 10,000+ Clients <br /><span className="text-teal-500">Trust Us.</span></h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-10 font-medium">
                            Foreign document attestation is a high-stakes process. One mistake can mean months of delays. We provide the peace of mind that comes with a decade of expertise.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/5 border-l-teal-500 border-l-4">
                                <div className="w-14 h-14 bg-white/10 rounded-2xl shadow-sm flex items-center justify-center text-white font-heading font-extrabold text-2xl">12+</div>
                                <div className="text-sm font-bold text-slate-200 uppercase tracking-widest leading-none">Years of Continuous <br /><span className="text-teal-500">Excellence</span></div>
                            </div>
                            <div className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/5">
                                <div className="w-14 h-14 bg-white/10 rounded-2xl shadow-sm flex items-center justify-center text-white font-heading font-extrabold text-2xl">99%</div>
                                <div className="text-sm font-bold text-slate-200 uppercase tracking-widest leading-none">Client Retention <br /><span className="text-teal-500">Success Rate</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Grid */}
                    <div className="lg:col-span-7">
                        <div className="grid sm:grid-cols-2 gap-6">
                            {features.map((f, i) => (
                                <div key={i} className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-[2.5rem] border border-white/5 hover:border-teal-500/30 transition-all duration-500 group">
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-teal-500 group-hover:rotate-6 transition-all duration-300 shadow-inner">
                                        <f.icon className="w-6 h-6 text-teal-500 group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="font-heading font-bold text-xl text-white mb-3 tracking-tight">{f.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed font-medium">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
