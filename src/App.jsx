import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ServicesSection from './components/ServicesSection';
import RemoteWorkflow from './components/RemoteWorkflow';
import TaxCalendarResources from './components/TaxCalendarResources';
import TeamAndAbout from './components/TeamAndAbout';
import FaqAndContact from './components/FaqAndContact';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import ClientPortalModal from './components/ClientPortalModal';
import ArticleModal from './components/ArticleModal';

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState('accounting-auditing');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState('');
  const [portalOpen, setPortalOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState(null);

  const openBooking = (subject = '') => {
    setBookingSubject(subject);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0E0A26]">
      <Navbar
        onOpenBooking={openBooking}
        onOpenPortal={() => setPortalOpen(true)}
        onSelectService={setActiveServiceId}
      />

      <main className="flex-1">
        <Hero
          onOpenBooking={openBooking}
          onSelectService={setActiveServiceId}
        />

        <TrustBar />

        <ServicesSection
          activeServiceId={activeServiceId}
          onSelectService={setActiveServiceId}
          onBookService={(serviceTitle) =>
            openBooking(`Enquiry regarding ${serviceTitle}`)
          }
        />

        <RemoteWorkflow
          onOpenBooking={openBooking}
          onOpenPortal={() => setPortalOpen(true)}
        />

        <TaxCalendarResources onReadArticle={setActiveArticle} />

        <TeamAndAbout onOpenBooking={openBooking} />

        <FaqAndContact />
      </main>

      <Footer
        onOpenBooking={openBooking}
        onOpenPortal={() => setPortalOpen(true)}
      />

      {bookingOpen && (
        <ConsultationModal
          key={bookingSubject}
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialSubject={bookingSubject}
        />
      )}

      <ClientPortalModal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onBook={(topic) => openBooking(topic)}
      />
    </div>
  );
}
