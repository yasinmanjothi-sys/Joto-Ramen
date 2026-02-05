import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Menu from '@/components/Menu';
import Locations from '@/components/Locations';
import Community from '@/components/Community';
import Footer from '@/components/Footer';

export default function Home() {
  const restaurantImages = [
    "/gallery1/Screenshot 2026-02-05 at 11.15.01.png",
    "/gallery1/Screenshot 2026-02-05 at 11.15.26.png",
    "/gallery1/Screenshot 2026-02-05 at 11.17.12.png",
    "/gallery1/Screenshot 2026-02-05 at 11.17.39.png",
    "/gallery1/Screenshot 2026-02-05 at 11.18.01.png",
    "/gallery1/Screenshot 2026-02-05 at 11.18.29.png",
  ];

  const foodImages = [
    "/gallery2/Image-284-scaled.webp",
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop", // Ramen (Filler)
    "/gallery2/Image-56-scaled.jpg.webp",
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=800&auto=format&fit=crop", // Egg (Filler)
    "/gallery2/SaveClip.App_483009691_17887551660214402_1264783641833854465_n.webp",
    "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800&auto=format&fit=crop", // Noodles (Filler)
  ];

  return (
    <main className="min-h-screen flex flex-col w-full overflow-x-hidden bg-paper">
      <Navbar />
      <Hero />
      <Gallery images={restaurantImages} backgroundPattern="/artwork.svg" />
      <About />
      <Gallery images={foodImages} backgroundPattern="/artwork 2.svg?v=2" />
      <Menu />
      <Locations />
      <Community />
      <Footer />
    </main>
  );
}
