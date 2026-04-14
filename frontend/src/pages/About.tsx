import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold mb-8">About HOOWNS</h1>
          <div className="glass p-8 rounded-2xl prose prose-invert max-w-none">
            <p className="text-xl leading-relaxed text-text-secondary mb-6">
              We are a premium digital architecture firm based in the heart of innovation. 
              We don't just write code; we design and engineer scalable ecosystems for the future.
            </p>
            <p className="text-lg leading-relaxed text-text-secondary">
              At HOOWNS, we believe in the "Silicon Valley Minimalist" approach. Complexity should be hidden behind elegant interfaces, and high performance should be the default, not an afterthought. From NestJS microservices to frontend experiences, we use best-in-class technologies to deliver robust solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
