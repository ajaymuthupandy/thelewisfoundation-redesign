import Header from '../components/Header';
import Hero from '../components/Hero';
import Academy from '../components/Academy';
import Vision from '../components/Vision';
import Company from '../components/Company';
import Outreach from '../components/Outreach';
import Studio from '../components/Studio';
import Journal from '../components/Journal';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Academy />
        <Vision />
        <Company />
        <Outreach />
        <Studio />
        <Journal />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
