import { Helmet } from 'react-helmet-async';
import { Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const reviews = [
    {
        name: "Ahmed R.",
        role: "Software Engineer",
        text: "One Link took the stress entirely out of my Saudi Attestation process. Their handling of the Mosadaqa requirement was incredibly fast and highly professional! I got my visa approved without any hiccups."
    },
    {
        name: "Sara M.",
        role: "Medical Professional",
        text: "I needed my university degree and IBCC certificates attested for the UAE, along with Wafid processing. One Link delivered them to me ahead of schedule. They are transparent with fees and very responsive."
    },
    {
        name: "Usman K.",
        role: "Business Consultant",
        text: "Navigating Apostille requirements was confusing until I found One Link. Their team in Aabpara Market sorted out my commercial documents in record time. Excellent service, highly recommended!"
    },
    {
        name: "Farhan A.",
        role: "Civil Engineer",
        text: "The best consultancy in Islamabad for GCC attestation. I handed over my documents for Oman embassy attestation and they kept me updated at every stage. Complete peace of mind."
    },
    {
        name: "Dr. Ayesha H.",
        role: "Dentist",
        text: "I highly commend their professional approach. They guided me through the HEC verification and UAE MOFA attestation smoothly. I didn't have to visit a single government office myself."
    },
    {
        name: "Zainab T.",
        role: "Student",
        text: "Got my academic transcripts attested for my Master's abroad in record time. The team is very polite and their charges are very reasonable compared to others."
    }
];

export default function Testimonials() {
    return (
        <>
            <Helmet>
                <title>Client Testimonials | One Link</title>
                <meta name="description" content="Read reviews from our satisfied clients who have successfully secured their visas and attested documents with One Link." />
            </Helmet>

            {/* Page Header */}
            <section className="bg-primary text-white py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="max-w-3xl text-center mx-auto">
                        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">What Our Clients <span className="text-secondary">Say</span></h1>
                        <p className="text-xl text-gray-300">
                            10,000+ documents processed and counting. Read the success stories of professionals who trusted One Link.
                        </p>
                    </div>
                </div>
            </section>

            {/* Reviews Grid */}
            <section className="py-24 bg-neutral-light">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {reviews.map((review, i) => (
                            <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all relative mt-6">

                                {/* Avatar overlapping border */}
                                <div className="absolute -top-6 left-8 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center font-bold font-heading text-2xl border-4 border-white shadow-sm">
                                    {review.name.charAt(0)}
                                </div>

                                <Quote className="w-8 h-8 text-secondary/20 absolute top-8 right-8" />

                                <div className="mt-8 mb-4">
                                    <h5 className="font-heading font-bold text-lg text-primary">{review.name}</h5>
                                    <span className="text-xs text-secondary-teal uppercase tracking-wider font-bold">{review.role}</span>
                                </div>

                                <div className="flex gap-1 mb-6 text-secondary">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <svg key={star} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                                        </svg>
                                    ))}
                                </div>

                                <p className="text-gray-700 italic leading-relaxed">
                                    "{review.text}"
                                </p>

                            </div>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <h4 className="font-heading font-bold text-3xl text-primary mb-6">Ready to become our next success story?</h4>
                        <Link to="/contact" className="inline-block bg-primary text-white font-bold px-8 py-3 rounded hover:bg-primary/90 transition-colors shadow-md">
                            Get Started Today
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
