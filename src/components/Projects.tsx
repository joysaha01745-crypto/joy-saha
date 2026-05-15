import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const res = await axios.get("/api/projects");
      setProjects(res.data);
    } catch (err) {
      console.error("Projects fetch error", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const defaultProjects = [
    { 
      _id: "3", 
      title: "Web Design Agency", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/43876813/file/original-e89c7e7283ce70950b790652f817cb04.jpg?resize=1024x768&vertical=center", 
      description: "“Web Design Agency” appears at the top in a clean minimalist font, with “Agency” highlighted in bright blue.",
      designLink: "https://www.figma.com/design/nfTyD3vV9yURYRzOCN5Nil/Web-design-Agency?node-id=0-1&t=XisELUBH8K7AEiwJ-1"
    },
    { 
      _id: "4", 
      title: "IT Partner Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/46894535/file/0a1b00ad300fb406470e9dca43604363.jpg?resize=1024x737&vertical=center", 
      description: "A clean and professional promotional mockup for an IT Partner website, featuring responsive web design across desktop and mobile devices.",
      designLink: "https://www.figma.com/design/grn3rvVP9NYnxe6Cn4pvMl/IT-Partner-Website?node-id=0-1&t=ekIebIou4easuShU-1"
    },
    { 
      _id: "5", 
      title: "Gold Electrical Services", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/46820446/file/c17215c62ea17d2b00609e31324442a2.jpg?resize=1024x737&vertical=center", 
      description: "A modern website concept for a Sydney-based electrical services company focused on trust, clarity, and fast decision-making.",
      designLink: "https://receptive-darling-976041.framer.app/"
    },
    { 
      _id: "6", 
      title: "Modern healthcare website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/47714636/file/f6dc22939911c7e6ab4a0143d38a9219.png?resize=1024x768&vertical=center", 
      description: "Modern healthcare landing page concept designed with a clean and calming user experience in mind.",
      designLink: "https://peaceful-portal-pace.lovable.app/"
    },
    { 
      _id: "7", 
      title: "Apaleco Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/45927570/file/e3b1b4951489277bfaac035bcaf9aa4d.jpg?resize=1024x713&vertical=center", 
      description: "A clean and soft UI/UX concept designed for a senior-care and cognitive-stimulation platform.",
      designLink: "https://www.figma.com/design/37XQDhkh7AHa7V077UY2PN/Apaleco-Website-design?node-id=0-1&t=gJqQldP1hPhUUtmK-1"
    },
    { 
      _id: "8", 
      title: "Restaurant Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/47726618/file/ff6ac5e318ceac167040c1a629e95a9a.jpg?resize=1024x737&vertical=center", 
      description: "A refined digital experience crafted for a traditional Bavarian restaurant brand. This concept blends heritage-inspired typography, rich emerald tones, and immersive food photography to create an elegant hospitality-focused interface.",
      designLink: "https://stirring-empanada-79d627.netlify.app/"
    },
    { 
      _id: "9", 
      title: "Courier Services Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/43189171/file/original-7464e629c50ea87e5c0a20175e0981d8.jpg?resize=1024x737&vertical=center", 
      description: "A modern and professional web experience designed for a courier and logistics company focused on speed, reliability, and seamless customer interaction.",
      designLink: "https://www.figma.com/design/qEbgHLhifGW6MsTwE4liB0/Courier-Services-Website?node-id=0-1&t=sNnO4kOCkNE5AauD-1"
    }
  ];

  const displayProjects = projects.length > 0 ? projects : defaultProjects;

  return (
    <section id="projects" className="py-32 bg-[#F5F5F3]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Portfolio</span>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">Featured <span className="text-primary italic">Works</span></h2>
          </div>
          <div className="flex flex-col items-end gap-6">
            <p className="max-w-md text-paragraph/50 font-medium text-right">
              A selection of projects where I've blended aesthetics with functionality to deliver exceptional results.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {displayProjects.map((project, i) => (
            <motion.div
              key={project._id || i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => project._id && navigate(`/project/${project._id}`)}
              className="group cursor-pointer"
            >
              <div className="relative bg-white rounded-[40px] overflow-hidden mb-8 border border-headline/5 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={project.image || project.thumbnail} 
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 block"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                
                <div className="absolute top-8 right-8 w-16 h-16 bg-white rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-xl">
                   <ArrowUpRight className="w-6 h-6 text-headline" />
                </div>
              </div>

              <div className="space-y-4 px-4">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">0{i + 1}</span>
                  <div className="h-px flex-1 bg-headline/5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">{project.category}</span>
                </div>
                <h3 className="text-3xl font-bold tracking-tight group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-paragraph/50 line-clamp-2 font-medium leading-relaxed">
                  {project.description || project.shortDescription}
                </p>
                
                <div className="pt-2">
                   <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-headline group-hover:text-primary transition-colors">
                     View Project <ArrowUpRight className="w-3 h-3 text-primary" />
                   </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>

      <ProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchProjects}
      />
    </section>
  );
}
