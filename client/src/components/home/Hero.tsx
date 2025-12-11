import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

// Import images
import imgSalon from "@assets/generated_images/beauty_salon_facial_treatment.png";
import imgMassage from "@assets/generated_images/man_receiving_head_massage.png";
import imgCleaning from "@assets/generated_images/professional_home_deep_cleaning.png";
import imgElectrician from "@assets/generated_images/electrician_fixing_switch_board.png";
import imgAC from "@assets/generated_images/ac_repair_technician_servicing_unit.png";
import imgPainting from "@assets/generated_images/professional_painter_painting_wall.png";
import heroBg from "@assets/generated_images/professional_cleaner_in_modern_living_room.png";

const categories = [
  { title: "Salon for Women", image: imgSalon },
  { title: "Massage for Men", image: imgMassage },
  { title: "Cleaning & Pest", image: imgCleaning },
  { title: "Electrician & Plumber", image: imgElectrician },
  { title: "AC Repair", image: imgAC },
  { title: "Painting", image: imgPainting },
];

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-slate-50 pb-16 pt-8 md:pt-12 lg:pb-24">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-accent rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground mb-4"
          >
            Home services at your <span className="text-primary">doorstep</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Book trusted professionals for cleaning, salon, repairs and more across Bangalore
          </motion.p>

          {/* Large Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-2xl relative shadow-xl shadow-primary/5 rounded-2xl"
          >
            <div className="relative flex items-center bg-white rounded-2xl overflow-hidden border border-border/50 p-2">
               <Search className="absolute left-6 h-5 w-5 text-muted-foreground" />
               <input 
                  type="text" 
                  placeholder="What are you looking for?" 
                  className="w-full h-12 pl-12 pr-4 text-base outline-none placeholder:text-muted-foreground/70"
               />
               <button className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors">
                  Search
               </button>
            </div>
          </motion.div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <Card className="group cursor-pointer border-none shadow-sm hover:shadow-lg transition-all duration-300 bg-white overflow-hidden text-center h-full">
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm md:text-base leading-tight group-hover:text-primary transition-colors">
                    {cat.title}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
