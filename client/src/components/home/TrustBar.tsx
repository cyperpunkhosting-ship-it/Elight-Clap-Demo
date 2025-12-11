import { Star, Users, ShieldCheck } from "lucide-react";

export function TrustBar() {
  const items = [
    { icon: Star, label: "4.8/5 Average Rating", sub: "Based on 1M+ reviews" },
    { icon: Users, label: "10M+ Customers", sub: "Served globally" },
    { icon: ShieldCheck, label: "Verified Professionals", sub: "Background checked" },
  ];

  return (
    <div className="bg-white border-y border-border/50 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg">{item.label}</h4>
                <p className="text-sm text-muted-foreground">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
