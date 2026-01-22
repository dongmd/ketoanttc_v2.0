import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import PainPoints from './components/PainPoints';
import Solutions from './components/Solutions';
import Services from './components/Services';
import Commitment from './components/Commitment';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import FloatingContact from './components/FloatingContact';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <Stats />
        <PainPoints />
        <Solutions onOpenModal={openModal} />
        <Services onOpenModal={openModal} />
        <Commitment />
        <Process />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
      <FloatingContact />
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;