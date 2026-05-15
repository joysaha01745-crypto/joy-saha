import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, Calendar, Tag, ChevronRight } from "lucide-react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const defaultProjects = [
    { 
      _id: "3", 
      title: "Web Design Agency", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/43876813/file/original-e89c7e7283ce70950b790652f817cb04.jpg?resize=1024x768&vertical=center", 
      description: "“Web Design Agency” appears at the top in a clean minimalist font, with “Agency” highlighted in bright blue.",
      designLink: "https://www.figma.com/design/nfTyD3vV9yURYRzOCN5Nil/Web-design-Agency?node-id=0-1&t=XisELUBH8K7AEiwJ-1",
      createdAt: new Date().toISOString()
    },
    { 
      _id: "4", 
      title: "IT Partner Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/46894535/file/0a1b00ad300fb406470e9dca43604363.jpg?resize=1024x737&vertical=center", 
      description: "A clean and professional promotional mockup for an IT Partner website, featuring responsive web design across desktop and mobile devices.",
      designLink: "https://www.figma.com/design/grn3rvVP9NYnxe6Cn4pvMl/IT-Partner-Website?node-id=0-1&t=ekIebIou4easuShU-1",
      createdAt: new Date().toISOString()
    },
    { 
      _id: "5", 
      title: "Gold Electrical Services", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/46820446/file/c17215c62ea17d2b00609e31324442a2.jpg?resize=1024x737&vertical=center", 
      description: "A modern website concept for a Sydney-based electrical services company focused on trust, clarity, and fast decision-making.",
      designLink: "https://receptive-darling-976041.framer.app/",
      createdAt: new Date().toISOString()
    },
    { 
      _id: "6", 
      title: "Modern healthcare website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/47714636/file/f6dc22939911c7e6ab4a0143d38a9219.png?resize=1024x768&vertical=center", 
      description: "Modern healthcare landing page concept designed with a clean and calming user experience in mind.",
      designLink: "https://peaceful-portal-pace.lovable.app/",
      createdAt: new Date().toISOString()
    },
    { 
      _id: "7", 
      title: "Apaleco Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/45927570/file/e3b1b4951489277bfaac035bcaf9aa4d.jpg?resize=1024x713&vertical=center", 
      description: "A clean and soft UI/UX concept designed for a senior-care and cognitive-stimulation platform.",
      designLink: "https://www.figma.com/design/37XQDhkh7AHa7V077UY2PN/Apaleco-Website-design?node-id=0-1&t=gJqQldP1hPhUUtmK-1",
      createdAt: new Date().toISOString()
    },
    { 
      _id: "8", 
      title: "Restaurant Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/47726618/file/ff6ac5e318ceac167040c1a629e95a9a.jpg?resize=1024x737&vertical=center", 
      description: "A refined digital experience crafted for a traditional Bavarian restaurant brand. This concept blends heritage-inspired typography, rich emerald tones, and immersive food photography to create an elegant hospitality-focused interface.",
      designLink: "https://stirring-empanada-79d627.netlify.app/",
      createdAt: new Date().toISOString()
    },
    { 
      _id: "9", 
      title: "Courier Services Website", 
      category: "Web Design", 
      image: "https://cdn.dribbble.com/userupload/43189171/file/original-7464e629c50ea87e5c0a20175e0981d8.jpg?resize=1024x737&vertical=center", 
      description: "A modern and professional web experience designed for a courier and logistics company focused on speed, reliability, and seamless customer interaction. The design combines bold typography, dark premium visuals, and clean layouts to establish trust and efficiency across the platform.",
      designLink: "https://www.figma.com/design/qEbgHLhifGW6MsTwE4liB0/Courier-Services-Website?node-id=0-1&t=sNnO4kOCkNE5AauD-1",
      createdAt: new Date().toISOString()
    }
  ];

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await axios.get(`/api/projects`);
        const foundProject = res.data.find((p: any) => p._id === id);
        if (foundProject) {
          setProject(foundProject);
        } else {
          // Fallback to defaults
          const defaultProject = defaultProjects.find(p => p._id === id);
          if (defaultProject) {
            setProject(defaultProject);
          }
        }
      } catch (err) {
        console.error("Error fetching project details", err);
        // Fallback to defaults on error
        const defaultProject = defaultProjects.find(p => p._id === id);
        if (defaultProject) {
          setProject(defaultProject);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter mb-4">Project Not Found</h2>
        <p className="text-paragraph/50 mb-8">The project you are looking for doesn't exist or has been removed.</p>
        <button 
          onClick={() => navigate("/")}
          className="px-8 py-4 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/")}
            className="group flex items-center gap-2 text-headline/50 hover:text-primary transition-colors mb-12 font-bold uppercase tracking-widest text-[10px]"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
                  <span>{project.category || "Case Study"}</span>
                  <ChevronRight className="w-3 h-3" />
                  <span>Project Detail</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                  {project.title}
                </h1>
              </div>

              <div className="flex flex-wrap gap-8 py-8 border-y border-headline/5">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-headline/30 uppercase tracking-widest">Date</p>
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    {new Date(project.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-headline/30 uppercase tracking-widest">Type</p>
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Tag className="w-4 h-4 text-primary" />
                    {project.category}
                  </div>
                </div>
              </div>

              <p className="text-lg md:text-xl text-paragraph/70 font-medium leading-relaxed whitespace-pre-wrap">
                {project.description || project.fullDescription || "No detailed description provided."}
              </p>

              {project.designLink && (
                <div className="pt-8">
                  <a
                    href={project.designLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-4 px-12 py-6 bg-headline text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary transition-all active:scale-95 shadow-2xl"
                  >
                    View Project Design
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative rounded-[48px] overflow-hidden border border-headline/5 bg-white shadow-2xl"
            >
              <img 
                src={project.image || project.thumbnail} 
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
