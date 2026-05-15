import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, Plus, Check, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ProjectModal({ isOpen, onClose, onSuccess }: ProjectModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    designLink: "",
    category: "Product Design",
    featured: false
  });
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
        toast.error("Invalid file type. Only jpg, png, and webp are allowed.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSubmit = async (publishToHome: boolean = false) => {
    if (!formData.title) {
       toast.error("Title is required");
       return;
    }
    
    setLoading(true);
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("designLink", formData.designLink);
    data.append("category", formData.category);
    data.append("featured", publishToHome ? "true" : formData.featured.toString());
    if (image) data.append("image", image);

    try {
      await axios.post("/api/projects/new", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      toast.success(publishToHome ? "Project Published to Home!" : "Project Saved Successfully!");
      onSuccess();
      onClose();
      // Reset form
      setFormData({ title: "", description: "", designLink: "", category: "Product Design", featured: false });
      setImage(null);
      setPreview(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-headline/60 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-2xl rounded-[32px] overflow-hidden shadow-2xl relative z-10"
          >
            <div className="p-8 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Start a Project</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 max-h-[70vh] overflow-y-auto space-y-6">
              {/* Image Upload */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                className={`relative rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center group hover:border-primary transition-colors cursor-pointer overflow-hidden ${!preview ? 'aspect-video' : ''}`}
              >
                {preview ? (
                  <div className="w-full relative">
                    <img src={preview} alt="Preview" className="w-full h-auto block" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); setPreview(null); setImage(null); }}
                      className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur shadow-lg rounded-full hover:text-primary transition-colors z-10"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Drag & Drop or Click to Upload</span>
                    <span className="text-xs text-gray-400 mt-2">Max file size 5MB (JPG, PNG, WEBP)</span>
                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                  </label>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Project Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                    placeholder="Enter project title"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Design Link</label>
                    <input
                      type="text"
                      value={formData.designLink}
                      onChange={(e) => setFormData({ ...formData, designLink: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                      placeholder="Figma / Behance link"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium appearance-none"
                    >
                      <option>Product Design</option>
                      <option>Mobile Design</option>
                      <option>Web Design</option>
                      <option>Brand Identity</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-4 py-2 border-t border-gray-100 mt-4">
                  <button 
                    onClick={() => setFormData({ ...formData, featured: !formData.featured })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${formData.featured ? 'bg-primary' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.featured ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Mark as Featured</span>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gray-50 border-t border-gray-100 flex flex-col md:flex-row gap-4">
              <button
                onClick={onClose}
                className="flex-1 px-8 py-4 rounded-full border border-gray-200 font-bold uppercase tracking-widest text-xs hover:bg-gray-100 transition-all"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                onClick={() => handleSubmit(false)}
                className="flex-1 px-8 py-4 rounded-full border border-primary text-primary font-bold uppercase tracking-widest text-xs hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                Save Project
              </button>
              <button
                disabled={loading}
                onClick={() => handleSubmit(true)}
                className="flex-[1.5] px-8 py-4 rounded-full bg-primary text-white font-bold uppercase tracking-widest text-xs hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save & Publish to Home
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
