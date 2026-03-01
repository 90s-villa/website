import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import Rooms from '@/components/Rooms';
import Amenities from '@/components/Amenities';
import Contact from '@/components/Contact';
import About from '@/components/About';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Gallery />
      <Rooms />
      <Amenities />
      <Contact />
      <About />
      <Footer />
    </main>
  );
}
