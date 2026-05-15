import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileDown, X, Download } from "lucide-react";
import axios from "axios";

export default function Hero() {
  const [data, setData] = useState<any>(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const resumeImageUrl = "https://artifact.googleusercontent.com/download/6353995874287616/JOY%20SAHA%20resume.png?_gl=1*10gtoid*_ga*MjEwOTEwMTQxMy4xNzMzMDA3OTgx*_ga_SXP9V0L6DN*MTc0NzIzODgzOC43My4xLjE3NDcyNDA0MzguNjAuMC4w";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/hero/current");
        if (res.data._id) setData(res.data);
      } catch (err) {
        console.error("Hero fetch error", err);
      }
    };
    fetchData();
  }, []);

  const WORDS = data?.rotatingTitles?.length ? data.rotatingTitles : ["Video Editor", "AI Website Designer"];

  useEffect(() => {
    if (!WORDS.length) return;
    const handleTyping = () => {
      const fullWord = WORDS[currentWordIndex];
      
      if (isDeleting) {
        setCurrentText(prev => prev.slice(0, -1));
        setSpeed(80 + Math.random() * 40); // Slowed down deleting
      } else {
        setCurrentText(prev => fullWord.slice(0, prev.length + 1));
        setSpeed(200 + Math.random() * 100); // Slowed down typing
      }

      if (!isDeleting && currentText === fullWord) {
        setSpeed(2500); // Longer pause on full word
        setIsDeleting(true);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % WORDS.length);
        setSpeed(1000); // Longer pause before next word
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, speed, WORDS]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumeImageUrl;
    link.download = "Joy_Saha_Resume.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden py-16 md:py-20">
      {/* Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.02] overflow-hidden whitespace-nowrap">
        <motion.h1 
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="text-[25vw] font-black tracking-tighter"
        >
          * Designer * Digital * Creative * Designer * Digital * Creative *
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="flex flex-col items-start gap-8">
          <div className="space-y-4">
            {data?.isAvailable !== false && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest"
              >
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Available for new projects
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-2xl font-medium text-paragraph/60"
            >
              {data?.mainGreeting || "Hi, I'm"} {data?.name || "Joy Saha"}
            </motion.p>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight flex flex-col items-start"
          >
            <span className="font-normal text-paragraph/50 text-xl md:text-3xl leading-relaxed">
              {data?.mainTitlePrefix || "Looking For a"}
            </span>
            <span className="font-medium text-headline leading-tight">
              {data?.secondTitleLine || "Figma Designer &"}
            </span>
            <span className="text-primary font-bold inline-block relative min-h-[1.2em] text-5xl md:text-7xl lg:text-8xl transition-all duration-500">
              {currentText || "\u00A0"}
              <span className="inline-block w-[2px] md:w-[4px] h-[0.8em] bg-primary ml-2 animate-pulse align-middle" />
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-base md:text-lg text-paragraph/60 max-w-xl font-medium leading-relaxed"
          >
            {data?.subtitle || "I specialize in crafting premium digital experiences through minimalist design, strategic UX, and high-quality motion."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center mt-4"
          >
            <a 
              href="#projects"
              className="bg-[#D01100] text-white px-8 md:px-10 py-4 md:py-5 rounded-full text-xs md:text-sm font-bold hover:shadow-2xl hover:shadow-[#D01100]/30 transition-all active:scale-95 flex items-center gap-2 uppercase tracking-widest"
            >
              View My Work
            </a>
            <button 
              onClick={() => setIsResumeOpen(true)}
              className="bg-transparent border-2 border-[#D01100] text-[#D01100] px-8 md:px-10 py-4 md:py-5 rounded-full text-xs md:text-sm font-bold hover:bg-[#D01100]/5 transition-all active:scale-95 uppercase tracking-widest cursor-pointer flex items-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              Resume
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-4 md:gap-6 pt-4"
          >
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-brand-bg bg-headline/10 overflow-hidden">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} 
                    alt="client"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-xs md:text-sm font-medium opacity-50">Trusted by startups worldwide</p>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="aspect-[4/5] rounded-[40px] xl:rounded-[60px] overflow-hidden border-[8px] xl:border-[12px] border-white shadow-2xl shadow-headline/10 relative z-10 group">
            <img 
              src={data?.profileImage || "https://scontent.fdac177-1.fna.fbcdn.net/v/t39.30808-6/493945176_4133284290326845_1735825811233782969_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeGuq67D5Povh_c4HcwFmeE6riR3W4NGsyauJHdbg0azJuylYZUesg5zVjlh4nRKztPhOUnBr-aR_fNctBeqIjzD&_nc_ohc=__KBz6ysqL0Q7kNvwGWUdnJ&_nc_oc=AdqzeL8-ddqSq8InKxT324Y01oCrewWQ5pgitnYh4tlWjaYs5fmw8T8Pr4J4vhUynn0&_nc_zt=23&_nc_ht=scontent.fdac177-1.fna&_nc_gid=A8zM3nF4PftpenfLT_Kncg&_nc_ss=7b2a8&oh=00_Af54A9pz16cA5t35dpelX3OzCEXjU6aZq_UPgpQlv1uA3A&oe=6A092836"} 
              alt="Joy Saha Hero"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>
          
          {/* Decorative Back Shape */}
          <div className="absolute -inset-4 bg-primary/10 rounded-[60px] rotate-6 -z-0" />
          
          {/* Floating Stats */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-10 bg-white p-6 rounded-3xl shadow-xl border border-headline/5 z-20"
          >
            <span className="block text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1">Expertise</span>
            <span className="block text-xl font-bold tracking-tighter">UI/UX Designer</span>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -top-10 -right-10 bg-headline text-white p-6 rounded-3xl shadow-xl z-20"
          >
            <span className="block text-2xl font-bold font-mono">5+</span>
            <span className="text-[8px] font-bold uppercase tracking-widest opacity-60">Years XP</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll Down</span>
        <div className="w-px h-12 bg-headline" />
      </motion.div>

      {/* Resume Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setIsResumeOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 md:p-6 border-b">
                <h3 className="text-xl font-bold">Resume</h3>
                <div className="flex items-center gap-2 md:gap-4">
                  <button 
                    onClick={handleDownload}
                    className="flex items-center gap-2 bg-[#D01100] text-white px-4 py-2 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-[#D01100]/20 transition-all active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                  <button 
                    onClick={() => setIsResumeOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-auto p-4 md:p-8 bg-gray-50 flex items-center justify-center">
                <img 
                  src={resumeImageUrl}
                  alt="Resume"
                  className="max-w-full h-auto shadow-xl rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
