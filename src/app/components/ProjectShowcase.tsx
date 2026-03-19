import Masonry from 'react-responsive-masonry';
import { motion } from 'motion/react';

interface Project {
  id: number;
  title: string;
  location: string;
  image: string;
  category: string;
}

interface ProjectShowcaseProps {
  projects: Project[];
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  return (
    <section id="projects" className="py-20 px-6 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">Featured Projects</h2>
          <p className="text-[#E0E0E0] text-lg max-w-2xl mx-auto">
            Delivering climate control excellence across Addis Ababa
          </p>
        </div>

        <Masonry columnsCount={3} gutter="24px" className="masonry-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Image with blur overlay */}
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{ filter: 'blur(2px)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              </div>

              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="inline-block px-3 py-1 bg-[#00BFFF]/20 border border-[#00BFFF]/40 rounded-full text-[#00BFFF] text-sm mb-3">
                  {project.category}
                </div>
                <h3 className="text-white text-xl mb-1">{project.title}</h3>
                <p className="text-[#E0E0E0]/80 text-sm">{project.location}</p>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 border-2 border-[#00BFFF]/0 group-hover:border-[#00BFFF]/50 rounded-2xl transition-all pointer-events-none" />
            </motion.div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}
