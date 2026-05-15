import React from "react";
import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  User, 
  MousePointer2, 
  Award, 
  Briefcase, 
  FolderKanban, 
  MessageSquare, 
  Search, 
  LogOut,
  ChevronRight,
  Wrench
} from "lucide-react";
import Dashboard from "../pages/Dashboard";
import HeroControl from "../pages/HeroControl";
import AboutControl from "../pages/AboutControl";
import SkillsControl from "../pages/SkillsControl";
import ToolKitControl from "../pages/ToolKitControl";
import ProjectsControl from "../pages/ProjectsControl";
import ExperienceControl from "../pages/ExperienceControl";
import MessagesControl from "../pages/MessagesControl";
import SEOControl from "../pages/SEOControl";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
  { icon: User, label: "Hero", path: "/admin/hero" },
  { icon: MousePointer2, label: "About", path: "/admin/about" },
  { icon: Award, label: "Skills", path: "/admin/skills" },
  { icon: Wrench, label: "Tool Kit", path: "/admin/toolkit" },
  { icon: FolderKanban, label: "Projects", path: "/admin/projects" },
  { icon: Briefcase, label: "Experience", path: "/admin/experience" },
  { icon: MessageSquare, label: "Messages", path: "/admin/messages" },
  { icon: Search, label: "SEO Settings", path: "/admin/seo" },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="flex h-screen bg-brand-bg font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col h-full overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">J</span>
            </div>
            <div>
              <h2 className="font-bold text-headline">Admin Control</h2>
              <p className="text-xs text-gray-400 font-medium">Joy Saha Portfolio</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group ${
                  isActive 
                    ? "bg-primary/5 text-primary shadow-sm" 
                    : "text-gray-500 hover:bg-gray-50 hover:text-headline"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                  <span className="font-semibold text-[15px]">{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-4 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all font-semibold"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-8 lg:p-12 max-w-6xl mx-auto">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="hero" element={<HeroControl />} />
            <Route path="about" element={<AboutControl />} />
            <Route path="skills" element={<SkillsControl />} />
            <Route path="toolkit" element={<ToolKitControl />} />
            <Route path="projects" element={<ProjectsControl />} />
            <Route path="experience" element={<ExperienceControl />} />
            <Route path="messages" element={<MessagesControl />} />
            <Route path="seo" element={<SEOControl />} />
          </Routes>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>
    </div>
  );
}
