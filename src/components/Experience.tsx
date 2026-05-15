import { motion } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";

const EXPERIENCES = [
  {
    year: "2023 - Present",
    company: "Google AI Studio",
    role: "Senior UI/UX Designer",
    description: "Leading the design for innovative AI tools and next-gen developer interfaces. Focused on making AI accessible through intuitive workflows.",
    type: "work"
  },
  {
    year: "2021 - 2023",
    company: "Creative Agency X",
    role: "Product Designer",
    description: "Designed digital products for over 20+ startups across fintech, healthcare, and e-commerce industries.",
    type: "work"
  },
  {
    year: "2019 - 2021",
    company: "Design University",
    role: "MSc in Digital Product Design",
    description: "Specialized in user behavior psychology and advanced interaction design paradigms.",
    type: "education"
  },
  {
    year: "2015 - 2019",
    company: "Tech Institute",
    role: "BSc in Interaction Design",
    description: "Foundational studies in visual communication, typography, and human-computer interaction.",
    type: "education"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-brand-bg relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black opacity-[0.02] whitespace-nowrap pointer-events-none">
        JOURNEY TIMELINE
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Pathfinder</span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">Experience & <span className="text-primary">Education</span></h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-headline/10 hidden md:block" />

          <div className="space-y-20">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 w-full md:w-auto text-center md:text-left">
                  <div className={`p-10 bg-white rounded-[40px] shadow-xl shadow-headline/5 border border-headline/5 relative ${i % 2 === 0 ? "md:mr-12" : "md:ml-12"}`}>
                    <div className={`absolute top-1/2 -translate-y-1/2 hidden md:block ${i % 2 === 0 ? "-right-3" : "-left-3"}`}>
                       <div className="w-6 h-6 bg-white border border-headline/5 rotate-45" />
                    </div>
                    
                    <div className="flex items-center justify-center md:justify-start gap-3 text-primary font-bold uppercase tracking-widest text-[10px] mb-4">
                      {exp.type === 'work' ? <Briefcase className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
                      {exp.year}
                    </div>
                    
                    <h3 className="text-2xl font-bold tracking-tight mb-2">{exp.company}</h3>
                    <h4 className="text-primary font-bold text-sm uppercase tracking-wider mb-4">{exp.role}</h4>
                    <p className="text-paragraph/60 leading-relaxed text-sm">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Central Circle */}
                <div className="relative z-10">
                   <div className="w-16 h-16 rounded-full bg-brand-bg border-4 border-white shadow-xl flex items-center justify-center group">
                      <div className="w-3 h-3 rounded-full bg-headline group-hover:bg-primary transition-colors" />
                   </div>
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
