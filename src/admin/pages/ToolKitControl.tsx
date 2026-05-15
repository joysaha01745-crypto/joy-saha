import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Plus, Trash2, Edit2, Save, X, Wrench, Zap } from "lucide-react";

interface Tool {
  _id?: string;
  name: string;
  icon: string;
  category: "Design" | "Development" | "AI";
  order: number;
}

export default function ToolKitControl() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Tool | null>(null);
  const [showModal, setShowModal] = useState(false);

  const fetchData = async () => {
    try {
      const res = await axios.get("/api/tools");
      setTools(res.data);
    } catch (err) {
      toast.error("Failed to load tools");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (tool: Tool) => {
    try {
      const token = localStorage.getItem("token");
      if (tool._id) {
        await axios.put(`/api/tools/${tool._id}`, tool, { headers: { Authorization: `Bearer ${token}` } });
      } else {
        await axios.post("/api/tools", tool, { headers: { Authorization: `Bearer ${token}` } });
      }
      fetchData();
      setShowModal(false);
      toast.success("Saved!");
    } catch (err) {
      toast.error("Failed to save");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tool Kit</h1>
        <button 
          onClick={() => { setEditing({ name: "", icon: "Zap", category: "Design", order: tools.length }); setShowModal(true); }}
          className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Tool
        </button>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {tools.map((tool) => (
          <div key={tool._id} className="bg-white p-6 rounded-3xl border border-gray-100 flex flex-col items-center gap-4 relative group">
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <span className="font-bold text-headline text-center">{tool.name}</span>
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
              <button onClick={() => { setEditing(tool); setShowModal(true); }} className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-primary"><Edit2 className="w-3 h-3" /></button>
              <button 
                onClick={async () => {
                  if(!confirm("Delete?")) return;
                  const token = localStorage.getItem("token");
                  await axios.delete(`/api/tools/${tool._id}`, { headers: { Authorization: `Bearer ${token}` } });
                  fetchData();
                }}
                className="p-1 hover:bg-red-50 rounded-lg text-red-500"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && editing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-[32px] p-8 space-y-6">
            <h2 className="text-xl font-bold">Manage Tool</h2>
            <div className="space-y-4">
              <input value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl outline-none" placeholder="Tool Name" />
              <select value={editing.category} onChange={e => setEditing({...editing, category: e.target.value as any})} className="w-full bg-gray-50 p-4 rounded-xl outline-none">
                <option value="Design">Design</option>
                <option value="Development">Development</option>
                <option value="AI">AI</option>
              </select>
              <input type="number" value={editing.order} onChange={e => setEditing({...editing, order: parseInt(e.target.value)})} className="w-full bg-gray-50 p-4 rounded-xl outline-none" placeholder="Order" />
            </div>
            <button onClick={() => handleSave(editing)} className="w-full bg-primary text-white py-4 rounded-xl font-bold">Save Tool</button>
            <button onClick={() => setShowModal(false)} className="w-full py-4 text-gray-400 font-bold">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
