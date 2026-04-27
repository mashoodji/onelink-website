import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';

// Individual Service Pages
import UAEEttestation from './pages/services/UAEEttestation';
import SaudiCulture from './pages/services/SaudiCulture';
import HECAttestation from './pages/services/HECAttestation';
import IBCCAttestation from './pages/services/IBCCAttestation';
import WafidMedical from './pages/services/WafidMedical';
import NPBAttestation from './pages/services/NPBAttestation';
import QatarAttestation from './pages/services/QatarAttestation';
import OmanAttestation from './pages/services/OmanAttestation';
import KuwaitAttestation from './pages/services/KuwaitAttestation';
import BahrainAttestation from './pages/services/BahrainAttestation';
import SaudiMosadaqa from './pages/services/SaudiMosadaqa';
import HagueApostille from './pages/services/HagueApostille';
import WESVerification from './pages/services/WESVerification';
import IQASVerification from './pages/services/IQASVerification';
import ICASVerification from './pages/services/ICASVerification';
import SaudiVisitVisa from './pages/services/SaudiVisitVisa';
import ItalyReunion from './pages/services/ItalyReunion';
import PoliceCertificate from './pages/services/PoliceCertificate';
import MOFAAttestation from './pages/services/MOFAAttestation';

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-heading font-bold text-teal-600 mb-4">404</h1>
      <p className="text-gray-500 text-xl mb-8">Page not found.</p>
      <Link to="/" className="inline-flex items-center justify-center px-10 py-5 bg-teal-600 text-white rounded-2xl font-bold hover:bg-teal-700 transition-all shadow-lg shadow-teal-900/10">
        Go to Homepage
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />

            {/* Service Routes */}
            <Route path="services/uae" element={<UAEEttestation />} />
            <Route path="services/saudi-culture" element={<SaudiCulture />} />
            <Route path="services/hec-attestation" element={<HECAttestation />} />
            <Route path="services/ibcc-attestation" element={<IBCCAttestation />} />
            <Route path="services/wafid-medical" element={<WafidMedical />} />
            <Route path="services/npb-pcc" element={<NPBAttestation />} />
            <Route path="services/qatar" element={<QatarAttestation />} />
            <Route path="services/oman" element={<OmanAttestation />} />
            <Route path="services/kuwait" element={<KuwaitAttestation />} />
            <Route path="services/bahrain" element={<BahrainAttestation />} />
            <Route path="services/saudi-mosadaqa" element={<SaudiMosadaqa />} />
            <Route path="services/hague-apostille" element={<HagueApostille />} />
            <Route path="services/wes-verification" element={<WESVerification />} />
            <Route path="services/iqas-verification" element={<IQASVerification />} />
            <Route path="services/icas-verification" element={<ICASVerification />} />
            <Route path="services/saudi-visit-visa" element={<SaudiVisitVisa />} />
            <Route path="services/italy-reunion" element={<ItalyReunion />} />
            <Route path="services/police-certificate" element={<PoliceCertificate />} />
            <Route path="services/mofa-attestation" element={<MOFAAttestation />} />

            <Route path="about" element={<About />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </HelmetProvider>
  );
}
