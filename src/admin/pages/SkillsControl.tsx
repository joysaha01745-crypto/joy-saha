import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Plus, Trash2, Edit2, Save, X, Award, GripVertical } from "lucide-react";

interface Skill {
  _id?: string;
  name: string;
  description: string;
  order: number;
  isActive: boolean;
}

export default function SkillsControl() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [showModal, setShowModal] = useState(false);

  const fetchSkills = async () => {
    try {
      const res = await axios.get("/api/skills");
      setSkills(res.data);
    } catch (err) {
      toast.error("Failed to load skills");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleSave = async (skill: Skill) => {
    try {
      const token = localStorage.getItem("token");
      if (skill._id) {
        await axios.put(`/api/skills/${skill._id}`, skill, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Skill updated!");
      } else {
        await axios.post("/api/skills", skill, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Skill added!");
      }
      fetchSkills();
      setShowModal(false);
      setEditingSkill(null);
    } catch (err) {
      toast.error("Failed to save skill");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/skills/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Skill deleted");
      fetchSkills();
    } catch (err) {
      toast.error("Failed to delete skill");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-headline">Skills Management</h1>
          <p className="text-gray-500 mt-1">Add or edit your skills and core competencies.</p>
        </div>
        <button 
          onClick={() => { setEditingSkill({ name: "", description: "", order: skills.length, isActive: true }); setShowModal(true); }}
          className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl transition-all"
        >
          <Plus className="w-5 h-5" />
          Add New Skill
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => (
          <div key={skill._id} className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-all flex items-start gap-4 h-full relative group">
            <div className="p-3 bg-gray-50 rounded-xl">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-headline">{skill.name}</h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{skill.description}</p>
              {!skill.isActive && (
                <span className="mt-3 inline-block px-3 py-1 bg-gray-100 text-[10px] font-bold text-gray-400 uppercase rounded-full">Inactive</span>
              )}
            </div>
            <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setEditingSkill(skill); setShowModal(true); }} className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-primary"><Edit2 className="w-4 h-4" /></button>
              <button onClick={() => skill._id && handleDelete(skill._id)} className="p-2 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {showModal && editingSkill && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-[32px] p-8 space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{editingSkill._id ? "Edit Skill" : "New Skill"}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors"><X className="w-6 h-6 text-gray-400" /></button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Skill Name</label>
                <input
                  type="text"
                  value={editingSkill.name}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="UI Design"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Description</label>
                <textarea
                  value={editingSkill.description}
                  onChange={(e) => setEditingSkill({ ...editingSkill, description: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium h-32 resize-none"
                  placeholder="Experience in creating interactive prototypes..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Order</label>
                  <input
                    type="number"
                    value={editingSkill.order}
                    onChange={(e) => setEditingSkill({ ...editingSkill, order: parseInt(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 pt-6 px-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={editingSkill.isActive}
                    onChange={(e) => setEditingSkill({ ...editingSkill, isActive: e.target.checked })}
                    className="w-5 h-5 accent-primary"
                  />
                  <label htmlFor="isActive" className="text-sm font-bold text-headline cursor-pointer">Active</label>
                </div>
              </div>
            </div>

            <button 
              onClick={() => handleSave(editingSkill)}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98]"
            >
              <Save className="w-5 h-5" />
              {editingSkill._id ? "Update Skill" : "Create Skill"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
