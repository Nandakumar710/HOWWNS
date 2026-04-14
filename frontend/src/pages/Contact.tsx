import { useState } from 'react';
import axios from 'axios';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle'|'submitting'|'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await axios.post('http://localhost:3000/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Let's Talk</h1>
          <p className="text-text-secondary text-lg">Ready to build something extraordinary?</p>
        </div>
        
        {status === 'success' ? (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="glass p-8 rounded-2xl text-center border-brand/40">
            <h3 className="text-2xl font-semibold mb-2 text-brand">Message Received</h3>
            <p className="text-text-secondary">We'll get back to you within 24 hours.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl flex flex-col gap-6">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Name</label>
              <input required type="text" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand text-white transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
              <input required type="email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand text-white transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Message</label>
              <textarea required rows={5} value={formData.message} onChange={e=>setFormData({...formData, message: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand text-white transition-colors" />
            </div>
            <button disabled={status === 'submitting'} type="submit" className="bg-brand hover:bg-brand/90 disabled:opacity-50 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors">
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
              {status !== 'submitting' && <Send size={18} />}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
