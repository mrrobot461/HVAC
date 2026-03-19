import { Facebook, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#E0E0E0]/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-white text-xl mb-4">
              Addis <span className="text-[#00BFFF]">HVAC</span> Solutions
            </h3>
            <p className="text-[#E0E0E0]/70 mb-4 max-w-md">
              Leading provider of HVAC and MEP solutions in Ethiopia. Committed to delivering precision climate control for modern buildings.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#00BFFF]/20 border border-[#E0E0E0]/10 hover:border-[#00BFFF]/50 rounded-lg flex items-center justify-center transition-all"
              >
                <Facebook size={18} className="text-[#E0E0E0] hover:text-[#00BFFF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#00BFFF]/20 border border-[#E0E0E0]/10 hover:border-[#00BFFF]/50 rounded-lg flex items-center justify-center transition-all"
              >
                <Linkedin size={18} className="text-[#E0E0E0] hover:text-[#00BFFF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#00BFFF]/20 border border-[#E0E0E0]/10 hover:border-[#00BFFF]/50 rounded-lg flex items-center justify-center transition-all"
              >
                <Twitter size={18} className="text-[#E0E0E0] hover:text-[#00BFFF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#00BFFF]/20 border border-[#E0E0E0]/10 hover:border-[#00BFFF]/50 rounded-lg flex items-center justify-center transition-all"
              >
                <Mail size={18} className="text-[#E0E0E0] hover:text-[#00BFFF]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-[#E0E0E0]/70 hover:text-[#00BFFF] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#E0E0E0]/70 hover:text-[#00BFFF] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="text-[#E0E0E0]/70 hover:text-[#00BFFF] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#E0E0E0]/70 hover:text-[#00BFFF] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li className="text-[#E0E0E0]/70">Commercial HVAC</li>
              <li className="text-[#E0E0E0]/70">Residential Cooling</li>
              <li className="text-[#E0E0E0]/70">Ventilation Systems</li>
              <li className="text-[#E0E0E0]/70">Maintenance</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#E0E0E0]/10 text-center">
          <p className="text-[#E0E0E0]/50">
            © {currentYear} Addis HVAC Solutions. All rights reserved. | Excellence in Climate Control
          </p>
        </div>
      </div>
    </footer>
  );
}
