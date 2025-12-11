import { Award, Clock, Headphones, DollarSign } from "lucide-react";

export function USPSection() {
  const features = [
    {
      icon: Award,
      title: "High Quality & Certified",
      desc: "Skilled professionals trained to deliver top-notch service."
    },
    {
      icon: DollarSign,
      title: "Upfront Pricing",
      desc: "Transparent rates. No hidden charges or last-minute surprises."
    },
    {
      icon: Clock,
      title: "On-time Guarantee",
      desc: "We value your time. If we are late, you get a discount."
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      desc: "Our support team is always available to help you out."
    }
  ];

  return (
    <div className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Why Choose Elight Clap?</h2>
          <p className="text-muted-foreground text-lg">We bring the best professionals to your doorstep for a hassle-free experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
