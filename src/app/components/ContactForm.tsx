import { useState } from 'react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const projectTypes = [
  'Commercial HVAC Installation',
  'Residential Cooling System',
  'Ventilation & Air Quality',
  'Preventative Maintenance',
  'Emergency Repair',
  'System Upgrade',
  'Other',
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    companyName: '',
    projectType: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you shortly.');
    setFormData({ companyName: '', projectType: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">Get in Touch</h2>
          <p className="text-[#E0E0E0] text-lg max-w-2xl mx-auto">
            Ready to transform your climate control? Let's discuss your project
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-white text-2xl mb-6">Contact Information</h3>
              <p className="text-[#E0E0E0]/80 mb-8">
                Reach out to our team of certified HVAC professionals. We're here to help with all your climate control needs.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#00BFFF]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[#00BFFF]" size={20} />
                </div>
                <div>
                  <h4 className="text-white mb-1">Location</h4>
                  <p className="text-[#E0E0E0]/80">Bole Road, Addis Ababa, Ethiopia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#00BFFF]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#00BFFF]" size={20} />
                </div>
                <div>
                  <h4 className="text-white mb-1">Phone</h4>
                  <p className="text-[#E0E0E0]/80">+251 11 123 4567</p>
                  <p className="text-[#E0E0E0]/80">24/7 Emergency: +251 91 234 5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#00BFFF]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#00BFFF]" size={20} />
                </div>
                <div>
                  <h4 className="text-white mb-1">Email</h4>
                  <p className="text-[#E0E0E0]/80">info@addishvacsolutions.com</p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#121212] p-6 rounded-2xl border border-[#E0E0E0]/10">
              <h4 className="text-white mb-4">Operating Hours</h4>
              <div className="space-y-2 text-[#E0E0E0]/80">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-[#00BFFF]">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-[#00BFFF]">9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency Service</span>
                  <span className="text-[#CD7F32]">24/7 Available</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="companyName" className="block text-[#E0E0E0] mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="companyName"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-[#E0E0E0]/20 rounded-xl px-4 py-3 text-white placeholder-[#E0E0E0]/40 focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 transition-all"
                  placeholder="Your company or name"
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block text-[#E0E0E0] mb-2">
                  Project Type *
                </label>
                <select
                  id="projectType"
                  required
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-[#E0E0E0]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 transition-all"
                >
                  <option value="" className="bg-[#1A1A1A]">Select a project type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#1A1A1A]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[#E0E0E0] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full bg-[#1A1A1A] border border-[#E0E0E0]/20 rounded-xl px-4 py-3 text-white placeholder-[#E0E0E0]/40 focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 transition-all resize-none"
                  placeholder="Tell us about your project requirements..."
                />
              </div>

              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-[#00BFFF] to-[#008080] hover:from-[#00BFFF]/90 hover:to-[#008080]/90 text-white px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#00BFFF]/20 hover:shadow-[#00BFFF]/40"
              >
                Send Message
                <Send className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
