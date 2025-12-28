import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Package, Users, Star } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom py-32 lg:py-40">
        <div className="max-w-3xl">
          <span className="inline-block animate-fade-up text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            Premium Custom Printing
          </span>
          <h1 className="animate-fade-up animation-delay-100 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Craft Your Brand
            <span className="block text-accent">One Shirt at a Time</span>
          </h1>
          <p className="animate-fade-up animation-delay-200 text-primary-foreground/80 text-lg md:text-xl max-w-xl mb-8">
            Premium custom T-shirt printing and bulk manufacturing for businesses, 
            events, colleges, and resellers. Quality that speaks for itself.
          </p>
          
          <div className="animate-fade-up animation-delay-300 flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="hero" size="xl" asChild>
              <Link to="/quote">
                Get a Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/products">View Products</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="animate-fade-up animation-delay-400 grid grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-accent mb-1">
                <Package className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold">50K+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Orders Delivered</p>
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-accent mb-1">
                <Users className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold">500+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Happy Clients</p>
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-accent mb-1">
                <Star className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold">4.9</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Client Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/40 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary-foreground/60 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
