import { motion, AnimatePresence } from "motion/react";
import { Send, Mail, MapPin, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import React, { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setSuccessMessage(data.message || "Message Sent! I'll get back to you soon.");
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        console.error("Contact submission failed:", data.message);
        setErrorMessage(data.message || "Oops! Something went wrong. Please try again.");
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Let's Connect</span>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">Have a <span className="text-primary italic">Project?</span></h2>
              <p className="text-xl text-paragraph/50 max-w-md font-medium leading-relaxed">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Mail />, label: "Email", value: "joysaha01745@gmail.com" },
                { icon: <Phone />, label: "Phone", value: "01637606151" },
                { icon: <MapPin />, label: "Based in", value: "Dhaka, Bangladesh" },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-bg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">{item.label}</span>
                    <span className="block text-xl font-bold tracking-tight">{item.value}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-bg p-12 rounded-[50px] border border-headline/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white px-8 py-5 rounded-3xl border border-transparent focus:border-primary outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Enter your Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="Enter your Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white px-8 py-5 rounded-3xl border border-transparent focus:border-primary outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Subject</label>
                <input 
                  required
                  type="text" 
                  placeholder="Inquiry about new project"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full bg-white px-8 py-5 rounded-3xl border border-transparent focus:border-primary outline-none transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Message</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="Tell me about your amazing project..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white px-8 py-6 rounded-3xl border border-transparent focus:border-primary outline-none transition-all font-medium resize-none"
                />
              </div>

              <button 
                disabled={status === 'loading'}
                type="submit"
                className={`w-full py-6 rounded-3xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${
                  status === 'loading' ? 'bg-headline/20 cursor-not-allowed text-white' : 'bg-primary text-white hover:shadow-2xl hover:shadow-primary/30'
                }`}
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 text-green-600 bg-green-50 p-4 rounded-2xl justify-center text-sm font-bold"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    {successMessage}
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-2xl justify-center text-sm font-bold"
                  >
                    <AlertCircle className="w-5 h-5" />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
