import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  backgroundImage: string;
}

export function HeroSection({ backgroundImage }: HeroSectionProps) {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Modern HVAC System"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/80 via-[#121212]/70 to-[#121212]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl text-white mb-6 tracking-tight">
          Precision Climate Control for{' '}
          <span className="text-[#00BFFF]">Addis Ababa's</span> Modern Skyline
        </h1>
        <p className="text-xl md:text-2xl text-[#E0E0E0] mb-8 max-w-3xl mx-auto">
          MEP & HVAC Excellence: From Design to Installation & Maintenance
        </p>
        <button
          onClick={scrollToContact}
          className="group bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-[#121212] px-8 py-4 rounded-full text-lg inline-flex items-center gap-2 transition-all shadow-lg shadow-[#00BFFF]/20 hover:shadow-[#00BFFF]/40"
        >
          Schedule a Site Visit
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#00BFFF] rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-[#00BFFF] rounded-full" />
        </div>
      </div>
    </section>
  );
}
