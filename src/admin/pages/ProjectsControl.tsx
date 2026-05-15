import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Plus, Trash2, Edit2, Save, X, FolderKanban, ExternalLink, Github, Star, Image as ImageIcon } from "lucide-react";
import ImageUpload from "../components/ImageUpload";

interface Project {
  _id?: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  thumbnail: string;
  gallery: string[];
  liveLink: string;
  githubLink: string;
  category: string;
  isFeatured: boolean;
  order: number;
}

export default function ProjectsControl() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [newTech, setNewTech] = useState("");

  const fetchProjects = async () => {
    try {
      const res = await axios.get("/api/projects");
      setProjects(res.data);
    } catch (err) {
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSave = async (project: Project) => {
    try {
      const token = localStorage.getItem("token");
      if (project._id) {
        await axios.put(`/api/projects/${project._id}`, project, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Project updated!");
      } else {
        await axios.post("/api/projects", project, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Project added!");
      }
      fetchProjects();
      setShowModal(false);
      setEditingProject(null);
    } catch (err) {
      toast.error("Failed to save project");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Project deleted");
      fetchProjects();
    } catch (err) {
      toast.error("Failed to delete project");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-headline">Projects</h1>
          <p className="text-gray-500 mt-1">Showcase your best work to potential clients.</p>
        </div>
        <button 
          onClick={() => { setEditingProject({ title: "", shortDescription: "", fullDescription: "", techStack: [], thumbnail: "", gallery: [], liveLink: "", githubLink: "", category: "Web Design", isFeatured: false, order: projects.length }); setShowModal(true); }}
          className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Project
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p._id} className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="aspect-video relative overflow-hidden">
              <img src={p.thumbnail || "https://placehold.co/600x400"} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              {p.isFeatured && (
                <div className="absolute top-4 left-4 bg-primary text-white p-2 rounded-xl shadow-lg">
                  <Star className="w-4 h-4 fill-white" />
                </div>
              )}
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                <span>{p.category}</span>
              </div>
              <h3 className="text-xl font-bold text-headline mb-3 truncate">{p.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-6 font-medium h-10">{p.shortDescription}</p>
              
              <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => { setEditingProject(p); setShowModal(true); }} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-primary transition-all"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => p._id && handleDelete(p._id)} className="p-2 hover:bg-red-50 rounded-xl text-gray-400 hover:text-red-500 transition-all"><Trash2 className="w-4 h-4" /></button>
                </div>
                <div className="flex items-center gap-2">
                  {p.liveLink && <div className="p-2 bg-gray-50 rounded-lg"><ExternalLink className="w-3 h-3 text-gray-400" /></div>}
                  {p.githubLink && <div className="p-2 bg-gray-50 rounded-lg"><Github className="w-3 h-3 text-gray-400" /></div>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && editingProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-[40px] my-8 p-10 space-y-8 animate-in slide-in-from-bottom-4 duration-300 relative">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{editingProject._id ? "Edit Project" : "New project"}</h2>
              <button onClick={() => setShowModal(false)} className="p-3 hover:bg-gray-100 rounded-2xl transition-colors"><X className="w-6 h-6 text-gray-400" /></button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Project Title</label>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="E-commerce App"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Short Description</label>
                  <textarea
                    value={editingProject.shortDescription}
                    onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none h-24 resize-none"
                    placeholder="Brief overview for the card..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Tech Stack</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {editingProject.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold flex items-center gap-2">
                        {tech}
                        <X className="w-3 h-3 cursor-pointer" onClick={() => {
                          const updated = [...editingProject.techStack];
                          updated.splice(i, 1);
                          setEditingProject({ ...editingProject, techStack: updated });
                        }} />
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTech}
                      onChange={(e) => setNewTech(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (setEditingProject({ ...editingProject, techStack: [...editingProject.techStack, newTech] }), setNewTech(""))}
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none"
                      placeholder="Add tech..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Category</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none"
                    >
                      <option>UI/UX Design</option>
                      <option>Web Development</option>
                      <option>AI Solutions</option>
                      <option>Branding</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3 pt-6">
                    <input 
                      type="checkbox" 
                      checked={editingProject.isFeatured} 
                      onChange={(e) => setEditingProject({...editingProject, isFeatured: e.target.checked})}
                      className="w-5 h-5 accent-primary"
                    />
                    <label className="text-sm font-bold">Featured</label>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <ImageUpload 
                  label="Project Thumbnail"
                  currentImage={editingProject.thumbnail}
                  onUploadSuccess={(url) => setEditingProject({...editingProject, thumbnail: url})}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Live Link</label>
                    <input
                      type="text"
                      value={editingProject.liveLink}
                      onChange={(e) => setEditingProject({ ...editingProject, liveLink: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">GitHub Link</label>
                    <input
                      type="text"
                      value={editingProject.githubLink}
                      onChange={(e) => setEditingProject({ ...editingProject, githubLink: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none"
                      placeholder="https://github..."
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex gap-4">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 py-4 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 text-gray-400"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleSave(editingProject)}
                className="flex-[2] bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl transition-all"
              >
                <Save className="w-5 h-5" />
                {editingProject._id ? "Update Project" : "Create Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
