import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Column - Minimal Visual */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-5/12 flex justify-center"
          >
            <div className="relative w-full max-w-sm aspect-square">
              {/* Abstract Shape Structure */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand to-accent rounded-full blur-3xl opacity-20 animate-pulse-glow" />
              <div className="absolute inset-4 glass border border-white/10 rounded-[3rem] rotate-3 hover:rotate-0 transition-all duration-500 z-10 shadow-2xl" />
              <div className="absolute inset-8 bg-zinc-900 border border-white/5 rounded-[2rem] -rotate-6 hover:rotate-0 transition-all duration-500 z-20 overflow-hidden flex items-center justify-center">
                <div className="w-1/2 h-1/2 bg-gradient-to-br from-brand/50 to-accent/50 rounded-full blur-2xl" />
              </div>
              
              {/* Overlay elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/5 backdrop-blur-md rounded-full border border-white/10 z-30 flex items-center justify-center shadow-lg">
                <div className="w-8 h-8 rounded-full bg-brand/30 animate-ping" />
                <div className="absolute w-4 h-4 rounded-full bg-brand" />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full md:w-7/12 space-y-6"
          >
            <h2 className="text-brand text-sm font-bold tracking-widest uppercase mb-2">About HOOWNS</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Engineering the Future of <span className="text-gradient">Digital Architectures</span>
            </h3>
            
            <p className="text-text-secondary text-lg leading-relaxed">
              At HOOWNS, we are passionate about transforming complex challenges into elegant, scalable digital systems. Whether it's crafting lightning-fast web applications, powerful mobile experiences, or robust backend microservices, our team is dedicated to technical excellence.
            </p>
            
            <p className="text-text-secondary leading-relaxed">
              Driven by modern design patterns and cutting-edge technologies, we align our agile development workflow with your high-end business goals to deliver products that don't just work—they mesmerize.
            </p>

            <div className="pt-6 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-brand pl-4">
                <div className="text-3xl font-bold text-white mb-1">99%</div>
                <div className="text-text-secondary text-sm">Client Satisfaction</div>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <div className="text-3xl font-bold text-white mb-1">50+</div>
                <div className="text-text-secondary text-sm">Projects Deployed</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
