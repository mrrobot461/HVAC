import { Shield, Award, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: Shield,
    title: 'Verified Energy Efficiency',
    description: 'All systems optimized for maximum efficiency, reducing operational costs by up to 30%',
    stat: '30%',
    statLabel: 'Cost Reduction',
  },
  {
    icon: Award,
    title: 'Certified Engineers',
    description: 'Team of internationally certified HVAC professionals with local expertise',
    stat: '15+',
    statLabel: 'Years Experience',
  },
  {
    icon: Clock,
    title: '24/7 Emergency Support',
    description: 'Round-the-clock emergency response team ensuring minimal downtime',
    stat: '2hr',
    statLabel: 'Response Time',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 px-6 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">Why Choose Us</h2>
          <p className="text-[#E0E0E0] text-lg max-w-2xl mx-auto">
            Excellence backed by data, delivered by experts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Card */}
              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#121212] p-8 rounded-2xl border border-[#E0E0E0]/10 hover:border-[#00BFFF]/30 transition-all h-full">
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-[#00BFFF]/20 to-[#008080]/20 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon size={28} className="text-[#00BFFF]" />
                </div>

                {/* Stat */}
                <div className="mb-4">
                  <div className="text-4xl text-[#00BFFF] mb-1">{feature.stat}</div>
                  <div className="text-sm text-[#E0E0E0]/60">{feature.statLabel}</div>
                </div>

                {/* Content */}
                <h3 className="text-white text-xl mb-3">{feature.title}</h3>
                <p className="text-[#E0E0E0]/80 leading-relaxed">{feature.description}</p>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00BFFF]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
