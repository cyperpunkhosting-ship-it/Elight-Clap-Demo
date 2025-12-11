import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServiceProps {
  title: string;
  image: string;
  rating: number;
  price: number;
  reviews: number;
}

interface ServiceGridProps {
  title: string;
  services: ServiceProps[];
}

export function ServiceGrid({ title, services }: ServiceGridProps) {
  return (
    <div className="py-8 md:py-12 border-b border-border/40 last:border-0">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">{title}</h2>
          <Button variant="link" className="text-primary font-semibold">View All</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group flex flex-col bg-white border border-border/50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-bold">{service.rating}</span>
                  <span className="text-xs text-muted-foreground">({service.reviews})</span>
                </div>
              </div>
              
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">{service.title}</h3>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Starts at</span>
                    <span className="font-bold text-foreground">₹{service.price}</span>
                  </div>
                  <Button size="sm" variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                    Book
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
