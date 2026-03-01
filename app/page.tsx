'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Rooms from '@/components/Rooms';
import Amenities from '@/components/Amenities';
import BookingForm from '@/components/BookingForm';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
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
