import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { MessageCircle } from 'lucide-react';

// Scroll to top on route change
function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);
    return null;
}

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <ScrollToTop />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />

            {/* Floating WhatsApp button */}
            <a
                href="https://wa.me/923465337620"
                target="_blank"
                rel="noreferrer"
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-200"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-7 h-7" />
            </a>
        </div>
    );
}
