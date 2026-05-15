import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Save, Plus, X, User, Type, Link as LinkIcon, ToggleLeft, ToggleRight } from "lucide-react";
import ImageUpload from "../components/ImageUpload";

interface HeroData {
  name: string;
  mainGreeting: string;
  mainTitlePrefix: string;
  secondTitleLine: string;
  subtitle: string;
  rotatingTitles: string[];
  profileImage: string;
  isAvailable: boolean;
  ctaText: string;
  ctaLink: string;
  resumeUrl: string;
}

export default function HeroControl() {
  const [data, setData] = useState<HeroData>({
    name: "",
    mainGreeting: "",
    mainTitlePrefix: "",
    secondTitleLine: "",
    subtitle: "",
    rotatingTitles: [],
    profileImage: "",
    isAvailable: true,
    ctaText: "",
    ctaLink: "",
    resumeUrl: ""
  });
  const [loading, setLoading] = useState(true);
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/hero/current");
        if (res.data._id) setData(res.data);
      } catch (err) {
        toast.error("Failed to load hero data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/hero", data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Hero section updated successfully!");
    } catch (err) {
      toast.error("Failed to update hero section");
    }
  };

  const addTag = () => {
    if (!newTag.trim()) return;
    setData({ ...data, rotatingTitles: [...data.rotatingTitles, newTag.trim()] });
    setNewTag("");
  };

  const removeTag = (index: number) => {
    const updated = [...data.rotatingTitles];
    updated.splice(index, 1);
    setData({ ...data, rotatingTitles: updated });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-headline">Hero Section</h1>
          <p className="text-gray-500 mt-1">Control your first impression and availability.</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <User className="text-primary w-5 h-5" />
              Identity & Hero Text
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Display Name</label>
              <input
                type="text"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="Joy Saha"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Greeting Text</label>
              <input
                type="text"
                value={data.mainGreeting}
                onChange={(e) => setData({ ...data, mainGreeting: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="Hello, I'm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Hero Title Prefix</label>
              <input
                type="text"
                value={data.mainTitlePrefix}
                onChange={(e) => setData({ ...data, mainTitlePrefix: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="Looking For a"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Hero Title Line 2</label>
              <input
                type="text"
                value={data.secondTitleLine}
                onChange={(e) => setData({ ...data, secondTitleLine: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="Figma Designer &"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Subtitle Text</label>
              <textarea
                value={data.subtitle}
                onChange={(e) => setData({ ...data, subtitle: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium h-32 resize-none"
                placeholder="I craft meaningful digital experiences..."
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl bg-gray-50/50">
              <div className="flex items-center gap-3">
                {data.isAvailable ? <ToggleRight className="text-green-500 w-8 h-8 cursor-pointer" onClick={() => setData({...data, isAvailable: false})} /> : <ToggleLeft className="text-gray-300 w-8 h-8 cursor-pointer" onClick={() => setData({...data, isAvailable: true})} />}
                <div>
                  <p className="font-bold text-sm">Open for Work</p>
                  <p className="text-xs text-gray-400 font-medium">Shows availability status badge</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <Type className="text-primary w-5 h-5" />
              Rotating Titles
            </h3>
            
            <div className="flex flex-wrap gap-2">
              {data.rotatingTitles.map((tag, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-sm font-bold text-headline">
                  {tag}
                  <button onClick={() => removeTag(i)}><X className="w-4 h-4 text-gray-300 hover:text-red-500 transition-colors" /></button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTag()}
                className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="Add title (e.g. UX Designer)"
              />
              <button 
                onClick={addTag}
                className="p-4 bg-gray-100 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <ImageUpload 
              currentImage={data.profileImage}
              onUploadSuccess={(url) => setData({ ...data, profileImage: url })}
              label="Profile Avatar"
            />
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <LinkIcon className="text-primary w-5 h-5" />
              Call to Action
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Button Text</label>
                <input
                  type="text"
                  value={data.ctaText}
                  onChange={(e) => setData({ ...data, ctaText: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="View My Work"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Button Link</label>
                <input
                  type="text"
                  value={data.ctaLink}
                  onChange={(e) => setData({ ...data, ctaLink: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="#projects"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Resume Link</label>
              <input
                type="text"
                value={data.resumeUrl}
                onChange={(e) => setData({ ...data, resumeUrl: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="https://link-to-your-resume.pdf"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
