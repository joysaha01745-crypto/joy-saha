import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Plus, Trash2, Edit2, Save, X, Briefcase, GraduationCap } from "lucide-react";

interface Exp {
  _id?: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  type: "work" | "education";
  order: number;
}

export default function ExperienceControl() {
  const [items, setItems] = useState<Exp[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Exp | null>(null);
  const [showModal, setShowModal] = useState(false);

  const fetchData = async () => {
    try {
      const res = await axios.get("/api/experience");
      setItems(res.data);
    } catch (err) {
      toast.error("Failed to load experience");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (item: Exp) => {
    try {
      const token = localStorage.getItem("token");
      if (item._id) {
        await axios.put(`/api/experience/${item._id}`, item, { headers: { Authorization: `Bearer ${token}` } });
        toast.success("Updated!");
      } else {
        await axios.post("/api/experience", item, { headers: { Authorization: `Bearer ${token}` } });
        toast.success("Added!");
      }
      fetchData();
      setShowModal(false);
    } catch (err) {
      toast.error("Failed to save");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Experience & Education</h1>
        <button 
          onClick={() => { setEditing({ period: "", title: "", organization: "", description: "", type: "work", order: items.length }); setShowModal(true); }}
          className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add New
        </button>
      </header>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item._id} className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 rounded-xl">
                {item.type === 'work' ? <Briefcase className="w-6 h-6 text-primary" /> : <GraduationCap className="w-6 h-6 text-blue-500" />}
              </div>
              <div>
                <h3 className="font-bold text-headline">{item.title} @ {item.organization}</h3>
                <p className="text-sm text-gray-400 font-medium">{item.period}</p>
              </div>
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
              <button onClick={() => { setEditing(item); setShowModal(true); }} className="p-2 hover:bg-gray-100 rounded-xl"><Edit2 className="w-4 h-4" /></button>
              <button 
                onClick={async () => {
                  if(!confirm("Delete?")) return;
                  const token = localStorage.getItem("token");
                  await axios.delete(`/api/experience/${item._id}`, { headers: { Authorization: `Bearer ${token}` } });
                  fetchData();
                }}
                className="p-2 hover:bg-red-50 rounded-xl text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && editing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[32px] p-8 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Entry</h2>
              <button onClick={() => setShowModal(false)}><X /></button>
            </div>
            <div className="space-y-4">
              <input value={editing.title} onChange={e => setEditing({...editing, title: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl outline-none" placeholder="Role/Title" />
              <input value={editing.organization} onChange={e => setEditing({...editing, organization: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl outline-none" placeholder="Company/School" />
              <input value={editing.period} onChange={e => setEditing({...editing, period: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl outline-none" placeholder="2022 - Present" />
              <textarea value={editing.description} onChange={e => setEditing({...editing, description: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl outline-none h-32" placeholder="Description..." />
              <select value={editing.type} onChange={e => setEditing({...editing, type: e.target.value as any})} className="w-full bg-gray-50 p-4 rounded-xl outline-none">
                <option value="work">Work Experience</option>
                <option value="education">Education</option>
              </select>
            </div>
            <button onClick={() => handleSave(editing)} className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
              <Save className="w-5 h-5" /> Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
