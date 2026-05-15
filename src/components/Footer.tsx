import { motion } from "motion/react";
import { Facebook, Linkedin, Dribbble, ArrowUp } from "lucide-react";

const BehanceIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
    <path d="M22.06 6H14.4V7.64H22.06V6ZM14.39 12.75C14.41 12.21 14.58 11.8 14.89 11.53C15.2 11.26 15.63 11.13 16.18 11.13C16.7 11.13 17.13 11.26 17.47 11.52C17.8 11.78 17.97 12.19 18.01 12.75H14.39ZM13.25 14.12V14.51C13.25 15.77 13.59 16.75 14.28 17.44C14.97 18.13 15.93 18.48 17.15 18.48C18.28 18.48 19.22 18.18 19.98 17.59C20.73 17 21.14 16.03 21.2 14.67H19.34C19.22 14.93 19.04 15.13 18.8 15.28C18.55 15.43 18.2 15.5 17.75 15.5C17.06 15.5 16.54 15.31 16.17 14.94C15.8 14.57 15.59 14.04 15.54 13.35H21.2C21.21 13.2 21.21 13.06 21.21 12.92C21.21 11.64 20.87 10.63 20.2 9.9C19.53 9.17 18.57 8.81 17.32 8.81C16.1 8.81 15.12 9.17 14.39 9.9C13.66 10.63 13.29 11.64 13.28 12.92V14.12ZM2.43 18H8.23C8.98 18 9.54 17.81 9.89 17.43C10.24 17.05 10.42 16.51 10.42 15.8C10.42 15.19 10.29 14.71 10.02 14.38C9.76 14.05 9.35 13.82 8.8 13.68C9.55 13.53 10.08 13.24 10.37 12.83C10.66 12.42 10.8 11.85 10.8 11.11V11.08C10.8 10.37 10.62 9.84 10.27 9.47C9.91 9.1 9.35 8.91 8.59 8.91H2.43V18ZM4.87 13.08H7.43C7.88 13.08 8.22 13.16 8.44 13.32C8.66 13.48 8.77 13.76 8.77 14.15V14.18C8.77 14.57 8.66 14.86 8.44 15.03C8.21 15.2 7.87 15.28 7.42 15.28H4.87V13.08ZM4.87 10.3H7.21C7.62 10.3 7.92 10.37 8.12 10.51C8.31 10.65 8.41 10.89 8.41 11.24V11.27C8.41 11.61 8.31 11.85 8.12 11.99C7.92 12.13 7.62 12.2 7.21 12.2H4.87V10.3Z" />
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-headline text-brand-bg py-24 relative overflow-hidden">
      {/* Background Typography */}
      <div className="absolute inset-x-0 bottom-0 text-[15vw] font-black opacity-[0.02] leading-none pointer-events-none select-none text-center tracking-tighter">
        JOY SAHA
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <a href="#" className="text-3xl font-bold tracking-tighter">
            JOY<span className="text-primary">SAHA</span>
          </a>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-20 items-start mb-24">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight text-white">
              Ready to bring your <span className="text-primary italic">vision to life?</span>
            </h2>
            <div className="flex gap-4">
              {[
                { icon: <Facebook />, href: "https://www.facebook.com/profile.php?id=61578910700052" },
                { icon: <Linkedin />, href: "https://www.linkedin.com/in/joy-saha-122837375/" },
                { icon: <Dribbble />, href: "https://dribbble.com/joysaha12" },
                { icon: <BehanceIcon />, href: "https://www.behance.net/joysaha37" },
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-white hover:border-transparent transition-all active:scale-90"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-12">
             <div className="space-y-4 md:text-right">
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Navigation</span>
                <nav className="flex flex-col gap-4 text-2xl font-bold tracking-tight">
                   <a href="#projects" className="hover:text-primary transition-colors">Portfolio</a>
                   <a href="#about" className="hover:text-primary transition-colors">About</a>
                   <a href="#experience" className="hover:text-primary transition-colors">Resume</a>
                   <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
                </nav>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-24 border-t border-white/10 gap-8">
          <p className="text-sm font-medium opacity-40">
            © {new Date().getFullYear()} Joy Saha. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
          >
            Back to Top
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary transition-colors">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>

          <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest opacity-40">
            <a href="#" className="hover:opacity-100">Privacy Policy</a>
            <a href="#" className="hover:opacity-100">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
