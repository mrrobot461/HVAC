import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesGrid } from './components/ServicesGrid';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

// Project data
const projects = [
  {
    id: 1,
    title: 'Luxury Apartment Complex',
    location: 'Bole, Addis Ababa',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1604560842632-bd795d8f1275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGV0aGlvcGlhfGVufDF8fHx8MTc3MzU4MzQ0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    title: 'Commercial Office Tower',
    location: 'Kazanchis, Addis Ababa',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1767620511201-752fa2fdc989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0b3dlciUyMGdsYXNzJTIwZmFjYWRlfGVufDF8fHx8MTc3MzU4MzQ0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    title: 'Industrial Cooling System',
    location: 'Akaki, Addis Ababa',
    category: 'Industrial',
    image: 'https://images.unsplash.com/photo-1564164494009-3876b2d197f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwY29vbGluZyUyMGVxdWlwbWVudCUyMGluc3RhbGxhdGlvbnxlbnwxfHx8fDE3NzM1ODM0NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    title: 'Retail Complex HVAC',
    location: 'Megenagna, Addis Ababa',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1545280405-f06710f1779d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYWlyJTIwY29uZGl0aW9uaW5nJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc3MzU4MzQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    title: 'Ventilation System Upgrade',
    location: 'Piassa, Addis Ababa',
    category: 'Ventilation',
    image: 'https://images.unsplash.com/photo-1503518646760-43090c4b8d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwdmVudGlsYXRpb24lMjBkdWN0d29ya3xlbnwxfHx8fDE3NzM1ODM0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    title: 'Residential Cooling Installation',
    location: 'CMC, Addis Ababa',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1766201926837-6b8cb0383de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGNvb2xpbmclMjBzeXN0ZW18ZW58MXx8fHwxNzczNTgzNDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#121212]">
      <Header />
      <HeroSection backgroundImage="https://images.unsplash.com/photo-1759329172320-0e497820c2b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMEhWQUMlMjBzeXN0ZW0lMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzczNTgzNDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080" />
      <ServicesGrid />
      <WhyChooseUs />
      <ProjectShowcase projects={projects} />
      <ContactForm />
      <Footer />
    </div>
  );
}
