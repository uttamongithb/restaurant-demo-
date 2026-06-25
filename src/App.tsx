import { useState } from "react";
import Navbar from "./components/Navbar";
import BookingModal from "./components/BookingModal";
import SmoothScroll from "./components/SmoothScroll";
import Preloader from "./components/Preloader";
import Hero from "./sections/Hero";
import Menu from "./sections/Menu";
import Experience from "./sections/Experience";
import Testimonials from "./sections/Testimonials";
import Reserve from "./sections/Reserve";
import Footer from "./sections/Footer";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <SmoothScroll>
      <div className="min-h-screen w-full bg-cream font-body">
        <Preloader />
        <Navbar onBook={() => setBookingOpen(true)} />
        <Hero onBook={() => setBookingOpen(true)} />
        <Menu />
        <Experience />
        <Testimonials />
        <Reserve onBook={() => setBookingOpen(true)} />
        <Footer />
        <BookingModal
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
        />
        <div className="grain" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
      </div>
    </SmoothScroll>
  );
}
