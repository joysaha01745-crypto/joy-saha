import { motion } from "motion/react";
import { 
  Target, 
  Layers, 
  Workflow, 
  Globe, 
  Film 
} from "lucide-react";

const CORE_SKILLS = [
  {
    title: "UX Strategy",
    description: "Research-driven design decisions focused on user behavior, usability, and business goals.",
    icon: <Target className="w-6 h-6" />,
  },
  {
    title: "UI Design",
    description: "Clean, modern interface design with strong visual hierarchy and scalable design systems.",
    icon: <Layers className="w-6 h-6" />,
  },
  {
    title: "Wireframing & Prototyping",
    description: "Creating interactive prototypes and structured user flows from low to high fidelity.",
    icon: <Workflow className="w-6 h-6" />,
  },
  {
    title: "AI Website Creation",
    description: "Building fast, modern, AI-assisted websites with smart automation and scalable layouts.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: "Visual Storytelling & Motion",
    description: "Engaging motion design and video editing that enhances digital experiences.",
    icon: <Film className="w-6 h-6" />,
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#D01100] font-bold uppercase tracking-[0.3em] text-xs block"
            >
              Expertise
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold tracking-tighter text-headline"
            >
              My Core <span className="text-[#D01100]">Skills</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-paragraph/60 max-w-md text-lg leading-relaxed"
          >
            Combining strategic thinking with technical execution to deliver exceptional digital products.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SKILLS.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 40px rgba(208, 17, 0, 0.05)",
                borderColor: "#D01100"
              }}
              className={`group p-10 rounded-[32px] bg-white border border-gray-100 transition-all duration-300 ease-out flex flex-col items-start gap-6 relative ${
                index === 3 || index === 4 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-headline group-hover:bg-[#D01100]/5 group-hover:text-[#D01100] transition-colors duration-300">
                {skill.icon}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold tracking-tight text-headline group-hover:text-[#D01100] transition-colors duration-300">
                  {skill.title}
                </h3>
                <p className="text-paragraph/60 leading-relaxed line-clamp-2 text-base">
                  {skill.description}
                </p>
              </div>

              {/* Decorative gradient for hover effect */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-[#D01100] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-[32px] origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
