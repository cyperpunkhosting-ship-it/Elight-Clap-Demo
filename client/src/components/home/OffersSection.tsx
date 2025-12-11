import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import offer1 from "@assets/generated_images/home_cleaning_discount_banner.png";
import offer2 from "@assets/generated_images/luxury_salon_at_home_banner.png";
import offer3 from "@assets/generated_images/ac_service_summer_special_banner.png";

export function OffersSection() {
  const offers = [offer1, offer2, offer3, offer1];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 font-display">Best Offers for You</h2>
        
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {offers.map((offer, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
                  <img src={offer} alt="Offer" className="w-full h-auto object-cover aspect-[2/1]" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </div>
  );
}
