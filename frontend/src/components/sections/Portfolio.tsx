import { motion } from 'framer-motion';

const projects = [
  {
    title: "FinDash - Smart Analytics",
    image: "/portfolio-1.png",
    techStack: ["React", "TypeScript", "Tailwind", "NestJS"],
    category: "Web Application"
  },
  {
    title: "FitPulse - AI Trainer",
    image: "/portfolio-2.png",
    techStack: ["React Native", "GraphQL", "Python", "AWS"],
    category: "Mobile App"
  },
  {
    title: "NexDecentral - Web3 Protocol",
    image: "/portfolio-3.png",
    techStack: ["Next.js", "Solidity", "Framer Motion", "Vercel"],
    category: "Blockchain"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-bg-primary">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand text-sm font-bold tracking-widest uppercase mb-2">Featured Work</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white">
              Our <span className="text-gradient">Masterpieces</span>
            </h3>
          </div>
          <div>
            <button className="px-6 py-2 rounded-full border border-white/20 text-white font-medium hover:bg-white text-sm hover:text-black transition-colors">
              View All Projects
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Image Container with Zoom */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden glass-card mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-brand font-medium text-sm mb-1">{project.category}</p>
                  </div>
                </div>
              </div>

              {/* Text Description */}
              <div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-brand transition-colors">
                  {project.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-secondary text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
