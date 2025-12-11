import { useState } from "react";
import { Search, MapPin, Menu, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll listener effect if needed for transparent -> white navbar
  
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border/40 supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="font-display font-bold text-2xl tracking-tight text-primary">
            Elight Clap
          </Link>
          
          {/* Location - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary cursor-pointer transition-colors">
            <MapPin className="h-4 w-4" />
            <span>Bangalore</span>
          </div>
        </div>

        {/* Search - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search for 'AC Service'"
              className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-muted/50 focus:bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm outline-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="font-medium">
            Login
          </Button>
          <Button className="font-medium shadow-lg shadow-primary/20">
            Sign Up
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-6">
                <div className="flex flex-col gap-2">
                  <h3 className="font-medium text-muted-foreground text-sm uppercase tracking-wider">Account</h3>
                  <Button variant="outline" className="justify-start gap-2">
                    <User className="h-4 w-4" /> Login / Sign up
                  </Button>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-medium text-muted-foreground text-sm uppercase tracking-wider">Location</h3>
                  <Button variant="ghost" className="justify-start gap-2">
                    <MapPin className="h-4 w-4" /> Bangalore
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
