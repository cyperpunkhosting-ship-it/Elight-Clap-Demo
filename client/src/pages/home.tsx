import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { OffersSection } from "@/components/home/OffersSection";
import { ServiceGrid } from "@/components/home/ServiceGrid";
import { USPSection } from "@/components/home/USPSection";

// Import images for mock data
import imgSalon from "@assets/generated_images/beauty_salon_facial_treatment.png";
import imgMassage from "@assets/generated_images/man_receiving_head_massage.png";
import imgCleaning from "@assets/generated_images/professional_home_deep_cleaning.png";
import imgAC from "@assets/generated_images/ac_repair_technician_servicing_unit.png";

export default function Home() {
  const newAndPopular = [
    { title: "Intense Bathroom Cleaning", image: imgCleaning, rating: 4.8, reviews: 1240, price: 499 },
    { title: "Classic Haircut & Beard Trim", image: imgMassage, rating: 4.7, reviews: 850, price: 299 },
    { title: "Split AC Service", image: imgAC, rating: 4.9, reviews: 3200, price: 599 },
    { title: "Fruit Facial for Glow", image: imgSalon, rating: 4.8, reviews: 540, price: 899 },
  ];

  const mostBooked = [
    { title: "Sofa Cleaning (5 Seater)", image: imgCleaning, rating: 4.8, reviews: 900, price: 799 },
    { title: "Full Home Deep Cleaning", image: imgCleaning, rating: 4.7, reviews: 450, price: 2499 },
    { title: "Massage for Men (60 min)", image: imgMassage, rating: 4.8, reviews: 2100, price: 999 },
    { title: "Pedicure & Manicure", image: imgSalon, rating: 4.6, reviews: 300, price: 699 },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <OffersSection />
        
        <ServiceGrid title="New & Popular" services={newAndPopular} />
        <ServiceGrid title="Most Booked in Bangalore" services={mostBooked} />
        
        <USPSection />
      </main>
      <Footer />
    </div>
  );
}
