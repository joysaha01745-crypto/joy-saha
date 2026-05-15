import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Save, Info, Link as LinkIcon, FileText } from "lucide-react";
import ImageUpload from "../components/ImageUpload";

interface AboutData {
  description: string;
  resumeUrl: string;
  profileImage: string;
  buttonText: string;
  buttonLink: string;
}

export default function AboutControl() {
  const [data, setData] = useState<AboutData>({
    description: "",
    resumeUrl: "",
    profileImage: "",
    buttonText: "",
    buttonLink: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/about/current");
        if (res.data._id) setData(res.data);
      } catch (err) {
        toast.error("Failed to load about data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/about", data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("About section updated!");
    } catch (err) {
      toast.error("Failed to update about section");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-headline">About Section</h1>
          <p className="text-gray-500 mt-1">Tell your story and manage resume access.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl transition-all">
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <Info className="text-primary w-5 h-5" />
              Biography
            </h3>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Description</label>
              <textarea
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium h-64 resize-none"
                placeholder="Write your professional bio here..."
              />
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <FileText className="text-primary w-5 h-5" />
              Resume / CV
            </h3>
            <ImageUpload 
              currentImage={data.resumeUrl}
              onUploadSuccess={(url) => setData({ ...data, resumeUrl: url })}
              label="Resume File (PDF/Image Preview)"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <ImageUpload 
              currentImage={data.profileImage}
              onUploadSuccess={(url) => setData({ ...data, profileImage: url })}
              label="Secondary Profile Image"
            />
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <LinkIcon className="text-primary w-5 h-5" />
              Action Button
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Button Text</label>
                <input
                  type="text"
                  value={data.buttonText}
                  onChange={(e) => setData({ ...data, buttonText: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="Download CV"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Button Link</label>
                <input
                  type="text"
                  value={data.buttonLink}
                  onChange={(e) => setData({ ...data, buttonLink: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="/resume.pdf"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
