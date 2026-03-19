import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#121212]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-white text-2xl tracking-tight">
              Addis <span className="text-[#00BFFF]">HVAC</span> Solutions
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-[#121212] px-6 py-2 rounded-full transition-all"
            >
              Request a Quote
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4 border-t border-[#E0E0E0]/10 pt-4">
            <button
              onClick={() => scrollToSection('services')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors text-left"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors text-left"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors text-left"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-[#E0E0E0] hover:text-[#00BFFF] transition-colors text-left"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#00BFFF] hover:bg-[#00BFFF]/90 text-[#121212] px-6 py-2 rounded-full transition-all text-left"
            >
              Request a Quote
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
