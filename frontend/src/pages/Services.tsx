import { motion } from 'framer-motion';
import { Globe, Smartphone, PenTool, Server } from 'lucide-react';

const services = [
  { icon: Globe, title: 'Web Development', desc: 'High-performance, responsive web applications using React and Next.js.' },
  { icon: Smartphone, title: 'Mobile Apps', desc: 'Native-feel cross-platform applications for iOS and Android.' },
  { icon: PenTool, title: 'UI/UX Design', desc: 'Premium, user-centric interfaces focused on modern aesthetics.' },
  { icon: Server, title: 'Backend Engineering', desc: 'Scalable APIs and microservices powered by NestJS and Node.' }
];

export default function Services() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-text-secondary text-lg">Engineering at scale with modern architectures.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-2xl hover:border-white/20 transition-colors group"
            >
              <div className="bg-white/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand/20 group-hover:text-brand transition-colors text-white">
                <svc.icon size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{svc.title}</h3>
              <p className="text-text-secondary leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
