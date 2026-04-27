import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import CoreServices from '../components/home/CoreServices';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Process from '../components/home/Process';
import Testimonials from '../components/home/Testimonials';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <>
            <Helmet>
                <title>One Link | #1 Document Attestation Services in Pakistan</title>
                <meta name="description" content="Since 2012, One Link provides fast, reliable, and professional document attestation for UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Apostille services from Islamabad, Pakistan." />
            </Helmet>

            <Hero />
            <CoreServices />
            <WhyChooseUs />
            <Process />
            <Testimonials />

        </>
    );
}
