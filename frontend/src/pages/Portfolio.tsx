import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
};

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3000/projects')
      .then(res => setProjects(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-4">Selected Work</h1>
          <p className="text-text-secondary text-lg">A glimpse into the digital ecosystems we've built.</p>
        </div>
        
        {loading ? (
          <div className="animate-pulse flex flex-col md:flex-row gap-8">
            <div className="glass h-64 rounded-2xl flex-1"></div>
            <div className="glass h-64 rounded-2xl flex-1"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, i) => (
              <motion.div 
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-2xl group hover:border-brand/40 transition-all cursor-pointer"
              >
                <h3 className="text-2xl font-bold mb-3 group-hover:text-brand transition-colors">{proj.title}</h3>
                <p className="text-text-secondary mb-8">{proj.description}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.techStack.map(tech => (
                    <span key={tech} className="text-xs font-semibold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
