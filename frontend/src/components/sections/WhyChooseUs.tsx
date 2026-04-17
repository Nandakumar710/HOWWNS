import { motion } from 'framer-motion';
import { Target, Users, Code2, Rocket } from 'lucide-react';

const reasons = [
  {
    icon: <Users className="text-brand" size={24} />,
    title: "Expert Team",
    description: "Our developers are handpicked veterans in React, Node, and Cloud Architectures."
  },
  {
    icon: <Code2 className="text-accent" size={24} />,
    title: "Clean Code",
    description: "Maintainable, tested, and highly optimized codebases following bleeding-edge standards."
  },
  {
    icon: <Rocket className="text-brand-light" size={24} />,
    title: "Agile Delivery",
    description: "We ship fast and iterate quickly, ensuring your time-to-market is drastically reduced."
  },
  {
    icon: <Target className="text-purple-400" size={24} />,
    title: "Business Focused",
    description: "We don't just write code. We align our tech strategies with your core business metrics."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-bg-secondary/30 border-y border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3"
          >
            <h2 className="text-brand text-sm font-bold tracking-widest uppercase mb-2">Why Us?</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Built For Scale</h3>
            <p className="text-text-secondary leading-relaxed mb-8">
              We partner with startups and enterprises to build products that redefine industries. Here is why top executives choose HOOWNS.
            </p>
            <div className="h-1 w-20 bg-gradient-to-r from-brand to-accent rounded-full" />
          </motion.div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 flex flex-col gap-4 rounded-2xl"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center">
                  {reason.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{reason.title}</h4>
                <p className="text-text-secondary text-sm">{reason.description}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
