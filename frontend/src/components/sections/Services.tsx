import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { LayoutGrid, Smartphone, Server, Shield, Zap, Cloud } from 'lucide-react';

const services = [
  {
    icon: <LayoutGrid size={28} className="text-brand" />,
    title: "Web Development",
    description: "High-performance, React-based Single Page Applications with stunning, modern responsive designs."
  },
  {
    icon: <Server size={28} className="text-accent" />,
    title: "Backend Systems",
    description: "Robust, scalable microservices powered by NestJS and Node.js to handle enterprise workloads."
  },
  {
    icon: <Smartphone size={28} className="text-blue-400" />,
    title: "Mobile Apps",
    description: "Cross-platform mobile experiences that look and feel native, built with React Native."
  },
  {
    icon: <Cloud size={28} className="text-cyan-400" />,
    title: "Cloud Infrastructure",
    description: "Automated AWS/GCP deployments, ensuring 99.99% uptime and auto-scaling capabilities."
  },
  {
    icon: <Shield size={28} className="text-emerald-400" />,
    title: "Cybersecurity",
    description: "Enterprise-grade security audits and implemention to keep your data encrypted and safe."
  },
  {
    icon: <Zap size={28} className="text-amber-400" />,
    title: "Performance Audits",
    description: "Deep dive optimization for existing systems to minimize load times and maximize SEO."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { ease: "easeOut", duration: 0.6 }
  }
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-bg-secondary/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-brand text-sm font-bold tracking-widest uppercase mb-2">What We Do</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Our Expertise</h3>
            <p className="text-text-secondary leading-relaxed">
              We leverage state-of-the-art tech stacks to deliver end-to-end solutions. From polished frontends to impenetrable backends.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="glass-card p-8 rounded-2xl group flex flex-col items-start gap-4"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white group-hover:text-brand transition-colors">
                {service.title}
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                {service.description}
              </p>
              
              {/* Subtle bottom border glow effect on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-brand to-accent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
