import { motion } from "motion/react";
import { 
  Framer, 
  Layers, 
  PenTool, 
  Code2, 
  Workflow, 
  Zap, 
  Smartphone,
  Globe
} from "lucide-react";

const TOOLS = [
  { 
    name: "Figma", 
    icon: "https://skillicons.dev/icons?i=figma", 
    color: "#F24E1E" 
  },
  { 
    name: "Framer", 
    icon: "https://www.vectorlogo.zone/logos/framer/framer-icon.svg", 
    color: "#0055FF" 
  },
  { 
    name: "Illustrator", 
    icon: "https://skillicons.dev/icons?i=ai", 
    color: "#FF9A00" 
  },
  { 
    name: "Photoshop", 
    icon: "https://skillicons.dev/icons?i=ps", 
    color: "#31A8FF" 
  },
  { 
    name: "ChatGPT", 
    icon: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg", 
    color: "#10a37f" 
  },
  { 
    name: "Claude", 
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnM91o7r1wba01xcHW15PLqbe-ONaTIjOO3g&s", 
    color: "#D97757" 
  },
  { 
    name: "Gemini", 
    icon: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg", 
    color: "#8E75FF" 
  },
  { 
    name: "Lovable", 
    icon: "https://lovable.dev/favicon.ico", 
    color: "#FF4D4D" 
  },
  { 
    name: "Google AI Studio", 
    icon: "https://skillicons.dev/icons?i=gcp", 
    color: "#4285F4" 
  },
  { 
    name: "Google Stitch", 
    icon: "https://media2.dev.to/dynamic/image/width=1080,height=1080,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fzhshikvds4e6nn22fngm.png", 
    color: "#4285F4" 
  },
];

export default function ToolKit() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">The Arsenal</span>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">My <span className="text-primary italic">Tool Kit</span></h2>
          </div>
          <p className="max-w-md text-paragraph/50 font-medium">
            I leverage the latest design platforms and cutting-edge AI technologies to build high-performance digital products and visuals.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group bg-brand-bg p-8 rounded-[40px] border border-headline/5 flex flex-col items-center justify-center gap-6 hover:bg-white hover:shadow-2xl hover:shadow-headline/5 transition-all duration-500 cursor-pointer"
            >
              <div 
                className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center shadow-lg shadow-headline/5 group-hover:bg-primary/5 transition-colors duration-500 overflow-hidden p-3"
              >
                <img 
                  src={tool.icon} 
                  alt={tool.name} 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback for icons that might fail
                    e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=${tool.name}`;
                  }}
                />
              </div>
              <span className="font-bold text-[10px] tracking-widest uppercase opacity-40 group-hover:opacity-100 group-hover:text-primary transition-all text-center">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
