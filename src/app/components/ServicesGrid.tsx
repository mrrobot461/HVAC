import { Building2, Home, Wind, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    icon: Building2,
    title: 'Commercial HVAC',
    description: 'Complete climate control solutions for office buildings, retail spaces, and commercial complexes.',
    color: '#00BFFF',
  },
  {
    icon: Home,
    title: 'Residential Cooling',
    description: 'Energy-efficient air conditioning systems tailored for homes and apartments.',
    color: '#008080',
  },
  {
    icon: Wind,
    title: 'Ventilation Systems',
    description: 'Advanced air circulation and ventilation solutions for optimal indoor air quality.',
    color: '#00BFFF',
  },
  {
    icon: Wrench,
    title: 'Preventative Maintenance',
    description: '24/7 support and scheduled maintenance to ensure peak system performance.',
    color: '#CD7F32',
  },
];

export function ServicesGrid() {
  return (
    <section id="services" className="py-20 px-6 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">Our Services</h2>
          <p className="text-[#E0E0E0] text-lg max-w-2xl mx-auto">
            Comprehensive HVAC and MEP solutions designed for Ethiopia's unique climate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-[#121212] p-8 rounded-2xl border border-[#E0E0E0]/10 hover:border-[#00BFFF]/50 transition-all cursor-pointer hover:shadow-xl hover:shadow-[#00BFFF]/10"
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all group-hover:scale-110"
                style={{ backgroundColor: `${service.color}20` }}
              >
                <service.icon size={32} style={{ color: service.color }} />
              </div>
              <h3 className="text-white text-xl mb-3">{service.title}</h3>
              <p className="text-[#E0E0E0]/80">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
