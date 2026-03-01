import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Rooms from '@/components/Rooms';
import Amenities from '@/components/Amenities';
import BookingForm from '@/components/BookingForm';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata = {
  title: '90s Villa - Premium Private Pool Villa in Wayanad',
  description:
    '90s Villa is a luxury 3 BHK private pool villa with glass cottage in Muttil, Wayanad. Book direct and save with flexible room options and competitive rates.',
  keywords: 'villa, wayanad, pool, private villa, glass cottage, luxury stay, muttil',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Gallery />
      <Rooms />
      <Amenities />
      <BookingForm />
      <Contact />
      <Footer />
    </main>
  );
}
