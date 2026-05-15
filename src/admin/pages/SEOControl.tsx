import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Save, Search, Globe, Tag } from "lucide-react";
import ImageUpload from "../components/ImageUpload";

interface SEOData {
  title: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  favicon: string;
}

export default function SEOControl() {
  const [data, setData] = useState<SEOData>({
    title: "",
    metaDescription: "",
    keywords: "",
    ogImage: "",
    favicon: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/seo/current");
        if (res.data._id) setData(res.data);
      } catch (err) {
        toast.error("Failed to load SEO data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/seo", data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("SEO settings updated!");
    } catch (err) {
      toast.error("Failed to update SEO settings");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-headline">SEO Settings</h1>
          <p className="text-gray-500 mt-1">Optimize your portfolio for search engines and social sharing.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl transition-all">
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <Globe className="text-primary w-5 h-5" />
              Meta Data
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Website Title</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                placeholder="Joy Saha | UI/UX Designer Portfolio"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Meta Description</label>
              <textarea
                value={data.metaDescription}
                onChange={(e) => setData({ ...data, metaDescription: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium h-32 resize-none"
                placeholder="Minimal, modern UI/UX design portfolio..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Keywords</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input
                  type="text"
                  value={data.keywords}
                  onChange={(e) => setData({ ...data, keywords: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="ui/ux, designer, portfolio, joy saha"
                />
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-2 px-1">Comma separated values</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <Search className="text-primary w-5 h-5" />
              Social Preview (Open Graph)
            </h3>
            <ImageUpload 
              currentImage={data.ogImage}
              onUploadSuccess={(url) => setData({ ...data, ogImage: url })}
              label="Share Preview Image"
            />
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-gray-50 shadow-sm space-y-6">
            <ImageUpload 
              currentImage={data.favicon}
              onUploadSuccess={(url) => setData({ ...data, favicon: url })}
              label="Favicon (URL or Small Image)"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
