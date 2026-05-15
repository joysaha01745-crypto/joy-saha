import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  Mail, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Download,
  MoreVertical,
  Reply
} from "lucide-react";

interface Message {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function MessagesControl() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [selectedMsg, setSelectedMsg] = useState<Message | null>(null);

  const fetchMessages = async () => {
    try {
      const res = await axios.get("/api/messages");
      setMessages(res.data);
    } catch (err) {
      toast.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const markAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(`/api/messages/${id}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(messages.map(m => m._id === id ? { ...m, isRead: true } : m));
    } catch (err) {
      toast.error("Failed to mark as read");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Permanently delete this message?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/messages/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Message deleted");
      setMessages(messages.filter(m => m._id !== id));
      if (selectedMsg?._id === id) setSelectedMsg(null);
    } catch (err) {
      toast.error("Failed to delete message");
    }
  };

  const filteredMessages = filter === "unread" ? messages.filter(m => !m.isRead) : messages;

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-headline">Inquiries</h1>
          <p className="text-gray-500 mt-1">Manage contact submissions from your portfolio.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-400 hover:text-headline transition-all">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-280px)]">
        {/* Messages List */}
        <div className="lg:col-span-5 bg-white border border-gray-50 rounded-[32px] overflow-hidden flex flex-col shadow-sm">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100 w-full max-w-[200px]">
              <Search className="w-4 h-4 text-gray-300" />
              <input type="text" placeholder="Search..." className="bg-transparent outline-none text-xs w-full" />
            </div>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button 
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filter === "all" ? "bg-white text-headline shadow-sm" : "text-gray-400"}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filter === "unread" ? "bg-white text-headline shadow-sm" : "text-gray-400"}`}
              >
                Unread
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {filteredMessages.length === 0 ? (
              <div className="p-12 text-center text-gray-400">
                <Mail className="w-12 h-12 mx-auto mb-4 opacity-10" />
                <p className="font-bold">No messages found</p>
              </div>
            ) : (
              filteredMessages.map((msg) => (
                <button
                  key={msg._id}
                  onClick={() => { setSelectedMsg(msg); if (!msg.isRead) markAsRead(msg._id); }}
                  className={`w-full p-6 text-left border-b border-gray-50 transition-all hover:bg-gray-50 flex items-start gap-4 ${selectedMsg?._id === msg._id ? "bg-primary/5" : ""} ${!msg.isRead ? "bg-white" : "bg-white/50 animate-fade"}`}
                >
                  <div className={`mt-1 h-3 w-3 rounded-full shrink-0 ${!msg.isRead ? "bg-primary shadow-[0_0_8px_rgba(208,17,0,0.4)]" : "bg-transparent"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`font-bold transition-colors ${!msg.isRead ? "text-headline" : "text-gray-400"}`}>{msg.name}</h4>
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{new Date(msg.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className={`text-sm font-bold truncate mb-1 ${!msg.isRead ? "text-headline" : "text-gray-500"}`}>{msg.subject}</p>
                    <p className="text-xs text-gray-400 line-clamp-1">{msg.message}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Message Content */}
        <div className="lg:col-span-7 bg-white border border-gray-50 rounded-[32px] overflow-hidden flex flex-col shadow-sm">
          {selectedMsg ? (
            <>
              <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center font-bold text-primary text-xl">
                    {selectedMsg.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-headline">{selectedMsg.name}</h3>
                    <p className="text-sm text-gray-400">{selectedMsg.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleDelete(selectedMsg._id)} className="p-3 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-2xl transition-all">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <a href={`mailto:${selectedMsg.email}`} className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl text-sm font-bold hover:shadow-lg transition-all active:scale-95">
                    <Reply className="w-4 h-4" />
                    Reply
                  </a>
                </div>
              </div>

              <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
                <div className="mb-8">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 bg-gray-50 w-fit px-3 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    Received at {new Date(selectedMsg.createdAt).toLocaleString()}
                  </div>
                  <h2 className="text-2xl font-bold text-headline leading-tight">{selectedMsg.subject}</h2>
                </div>

                <div className="bg-gray-50/50 p-8 rounded-[32px] border border-gray-50">
                  <p className="text-headline leading-relaxed whitespace-pre-wrap font-medium">
                    {selectedMsg.message}
                  </p>
                </div>

                <div className="mt-12 p-8 border-2 border-dashed border-gray-100 rounded-[32px] text-center">
                  <p className="text-sm text-gray-400 mb-4">You can reply to this message directly via your email client.</p>
                  <a 
                    href={`mailto:${selectedMsg.email}?subject=Re: ${selectedMsg.subject}`}
                    className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
                  >
                    Launch Mail Client
                    <Download className="w-4 h-4 rotate-[135deg]" />
                  </a>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-300 p-12">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Mail className="w-10 h-10 opacity-20" />
              </div>
              <h3 className="text-xl font-bold text-gray-400">Select a message to read</h3>
              <p className="text-sm mt-2 font-medium">Use the sidebar on the left to navigate your inquiries</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #eee; border-radius: 10px; }
        .animate-fade { opacity: 0.7; }
      `}</style>
    </div>
  );
}
