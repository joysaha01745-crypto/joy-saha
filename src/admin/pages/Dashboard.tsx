import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FolderKanban, 
  Award, 
  MessageSquare, 
  Briefcase,
  ArrowUpRight,
  Plus,
  Mail,
  Zap,
  Globe,
  User,
  Search,
  Wrench
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

interface Stats {
  projects: number;
  skills: number;
  messages: number;
  experience: number;
  unreadMessages: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (err) {
        toast.error("Failed to load dashboard statistics");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="animate-pulse space-y-12">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-32 bg-gray-200 rounded-3xl" />
      ))}
    </div>
  </div>;

  const statCards = [
    { label: "Total Projects", value: stats?.projects || 0, icon: FolderKanban, color: "bg-blue-500", path: "/admin/projects" },
    { label: "Skills Listed", value: stats?.skills || 0, icon: Award, color: "bg-purple-500", path: "/admin/skills" },
    { label: "New Messages", value: stats?.unreadMessages || 0, icon: MessageSquare, color: "bg-red-500", path: "/admin/messages", highlight: (stats?.unreadMessages || 0) > 0 },
    { label: "Experience", value: stats?.experience || 0, icon: Briefcase, color: "bg-orange-500", path: "/admin/experience" },
  ];

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-headline">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, Joy. Here's what's happening with your portfolio.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            to="/" 
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-600 hover:shadow-md transition-all"
          >
            <Globe className="w-4 h-4" />
            Live Preview
          </Link>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl text-sm font-bold hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <Link 
            key={i} 
            to={stat.path}
            className={`p-6 bg-white rounded-3xl border border-gray-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-2xl bg-opacity-10`}>
                <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
            </div>
            <div>
              <span className="text-3xl font-bold text-headline">{stat.value}</span>
              <p className="text-sm font-medium text-gray-400 mt-1">{stat.label}</p>
            </div>
            {stat.highlight && (
              <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-red-500 uppercase tracking-widest bg-red-50 w-fit px-2 py-1 rounded-full">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                Action Required
              </div>
            )}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[32px] border border-gray-50 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Zap className="text-yellow-500 w-5 h-5" />
              <h2 className="text-xl font-bold">Quick Actions</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ActionCard 
              title="Update Availability" 
              desc="Change your hire status in hero" 
              icon={User} 
              path="/admin/hero"
            />
            <ActionCard 
              title="SEO Audit" 
              desc="Improve search rankings" 
              icon={Search} 
              path="/admin/seo"
            />
            <ActionCard 
              title="Read Messages" 
              desc="Respond to new inquiries" 
              icon={Mail} 
              path="/admin/messages"
            />
            <ActionCard 
              title="Toolbox Sync" 
              desc="Update your tech stack" 
              icon={Wrench} 
              path="/admin/toolkit"
            />
          </div>
        </div>

        <div className="bg-primary rounded-[32px] p-8 text-white flex flex-col justify-between shadow-2xl shadow-primary/20 relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold leading-tight">Need to showcase <br/> a new project?</h3>
            <p className="mt-4 text-white/80 font-medium">Keep your portfolio fresh by adding your latest experiments and creations.</p>
          </div>
          <button className="mt-8 bg-white text-primary px-8 py-4 rounded-2xl font-bold text-sm w-fit hover:shadow-xl transition-all active:scale-95 relative z-10">
            Start Adding
          </button>
          {/* Decorative element */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
        </div>
      </div>
    </div>
  );
}

function ActionCard({ title, desc, icon: Icon, path }: any) {
  return (
    <Link 
      to={path}
      className="p-5 border border-gray-100 rounded-2xl hover:border-primary/20 hover:bg-primary/5 transition-all flex items-start gap-4 group"
    >
      <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-white transition-colors">
        <Icon className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
      </div>
      <div>
        <h4 className="font-bold text-headline text-[15px]">{title}</h4>
        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
      </div>
    </Link>
  );
}
