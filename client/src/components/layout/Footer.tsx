import { Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-display font-bold text-xl text-primary mb-4">Elight Clap</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Your trusted partner for all home services. Quality, reliability, and safety guaranteed at your doorstep.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white border hover:border-primary/50 hover:text-primary transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white border hover:border-primary/50 hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white border hover:border-primary/50 hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white border hover:border-primary/50 hover:text-primary transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Anti-discrimination Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Customers</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">UC Reviews</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Categories Near You</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Partners</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Register as a Professional</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Partner Support</a></li>
            </ul>
            
            <div className="mt-6">
              <h4 className="font-semibold mb-4">Download App</h4>
              <div className="flex flex-col gap-2">
                <div className="h-10 bg-black text-white rounded flex items-center justify-center text-xs cursor-pointer hover:bg-black/80 transition-colors">
                   App Store
                </div>
                <div className="h-10 bg-black text-white rounded flex items-center justify-center text-xs cursor-pointer hover:bg-black/80 transition-colors">
                   Google Play
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 Elight Clap Technologies Pvt. Ltd.</p>
          <div className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> in Bangalore
          </div>
        </div>
      </div>
    </footer>
  );
}
