import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Edit3, Save, X, GraduationCap, Mail, Building2,
  Tag, CheckCircle2, Settings, LogOut, Heart,
  CalendarDays, Zap, Star, BookOpen, Users, Bell,
  Plus, Trash2
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { ALL_KEYWORDS } from "../data/mockData";

const KEYWORD_CATEGORIES = [
  { label: "AI & Data", items: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Data Science"] },
  { label: "Tech & Engineering", items: ["Software Engineering", "Web Development", "Mobile Dev", "Cybersecurity", "Robotics", "Quantum Computing"] },
  { label: "Science", items: ["Bioinformatics", "Neuroscience", "Climate Science", "Physics", "Chemistry", "Biology", "Space Tech"] },
  { label: "Math & Stats", items: ["Mathematics", "Statistics", "Economics"] },
  { label: "Business & Social", items: ["Entrepreneurship", "Product Management", "UX/UI Design", "Fintech", "Healthcare Tech", "Social Impact"] },
  { label: "Ethics & Future", items: ["Ethics in AI", "Sustainability", "Energy Systems", "Philosophy"] },
];

export default function MyProfile() {
  const { state, dispatch, getMatchedProfiles } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [editingKeywords, setEditingKeywords] = useState(false);
  const [name, setName] = useState(state.currentUser.name);
  const [bio, setBio] = useState(state.currentUser.bio);
  const [major, setMajor] = useState(state.currentUser.major);
  const [university, setUniversity] = useState(state.currentUser.university);
  const [year, setYear] = useState(state.currentUser.year);
  const [localKeywords, setLocalKeywords] = useState<string[]>(state.selectedKeywords);
  const [activeTab, setActiveTab] = useState<"profile" | "interests" | "activity">("profile");

  const matchedProfiles = getMatchedProfiles();

  function handleSave() {
    dispatch({ type: "UPDATE_PROFILE", payload: { name, bio, major, university, year } });
    setEditing(false);
  }

  function toggleKeyword(kw: string) {
    setLocalKeywords(prev =>
      prev.includes(kw) ? prev.filter(k => k !== kw) : [...prev, kw]
    );
  }

  function saveKeywords() {
    dispatch({ type: "SET_KEYWORDS", payload: localKeywords });
    setEditingKeywords(false);
  }

  const activityStats = [
    { label: "Connections", value: state.matchedIds.size, icon: <Heart className="w-4 h-4" />, color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/20" },
    { label: "Events Saved", value: state.likedEventIds.size, icon: <Zap className="w-4 h-4" />, color: "text-[#F02D65]", bg: "bg-[#F02D65]/10", border: "border-[#F02D65]/20" },
    { label: "Meetings", value: state.meetingRequests.length, icon: <CalendarDays className="w-4 h-4" />, color: "text-[#F02D65]", bg: "bg-[#F02D65]/10", border: "border-[#F02D65]/20" },
    { label: "Keywords", value: state.selectedKeywords.length, icon: <Tag className="w-4 h-4" />, color: "text-[#53A274]", bg: "bg-[#53A274]/10", border: "border-[#53A274]/20" },
  ];

  return (
    <div className="min-h-screen bg-white p-4 lg:p-8 pb-24 lg:pb-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#1E3765]">My Profile</h1>
            <p className="text-[#605E57] text-sm mt-0.5">Manage your information and interests</p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-[#605E57] hover:text-[#1E3765] text-sm border border-[#605E57]/50 hover:border-[#605E57]/60 px-3 py-1.5 rounded-lg transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-[#605E57]/40 rounded-2xl overflow-hidden mb-6"
        >
          {/* Cover */}
          <div className="h-28 bg-gradient-to-br from-[#1E3765]/60 via-[#F02D65]/20 to-slate-900 relative">
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: "radial-gradient(circle at 30% 50%, #6366f1 0%, transparent 60%)"
            }} />
          </div>
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-12 mb-4">
              <div className="relative">
                <img
                  src={state.currentUser.avatar}
                  alt={state.currentUser.name}
                  className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white shadow-xl"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#53A274] rounded-full ring-2 ring-white" />
              </div>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 border border-[#605E57]/50 hover:border-[#F02D65]/50 text-[#605E57] hover:text-[#F02D65]/80 px-3 py-1.5 rounded-xl text-sm transition-all mb-2"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit profile
                </button>
              ) : (
                <div className="flex gap-2 mb-2">
                  <button onClick={() => setEditing(false)} className="flex items-center gap-1.5 border border-[#605E57]/50 text-[#605E57] hover:text-[#1E3765] px-3 py-1.5 rounded-xl text-sm transition-all">
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                  <button onClick={handleSave} className="flex items-center gap-1.5 bg-[#F02D65] hover:bg-[#F02D65]/80 text-[#1E3765] px-3 py-1.5 rounded-xl text-sm transition-all">
                    <Save className="w-3.5 h-3.5" />
                    Save
                  </button>
                </div>
              )}
            </div>

            {!editing ? (
              <>
                <h2 className="text-xl font-bold text-[#1E3765] mb-0.5">{state.currentUser.name}</h2>
                <p className="text-[#605E57] text-sm mb-1">{state.currentUser.major}</p>
                <div className="flex items-center gap-2 text-[#605E57]/70 text-xs mb-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {state.currentUser.year} · {state.currentUser.university}
                </div>
                <div className="flex items-center gap-2 text-[#605E57]/70 text-xs mb-3">
                  <Mail className="w-3.5 h-3.5" />
                  {state.currentUser.email}
                </div>
                <p className="text-[#1E3765]/70 text-sm leading-relaxed">{state.currentUser.bio}</p>
              </>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#605E57] block mb-1">Full name</label>
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full bg-[#605E57]/10 border border-[#605E57]/40 rounded-lg px-3 py-2 text-sm text-[#1E3765] focus:outline-none focus:border-[#F02D65] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#605E57] block mb-1">University</label>
                    <input
                      value={university}
                      onChange={e => setUniversity(e.target.value)}
                      className="w-full bg-[#605E57]/10 border border-[#605E57]/40 rounded-lg px-3 py-2 text-sm text-[#1E3765] focus:outline-none focus:border-[#F02D65] transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#605E57] block mb-1">Major / Department</label>
                    <input
                      value={major}
                      onChange={e => setMajor(e.target.value)}
                      className="w-full bg-[#605E57]/10 border border-[#605E57]/40 rounded-lg px-3 py-2 text-sm text-[#1E3765] focus:outline-none focus:border-[#F02D65] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#605E57] block mb-1">Year</label>
                    <select
                      value={year}
                      onChange={e => setYear(e.target.value)}
                      className="w-full bg-[#605E57]/10 border border-[#605E57]/40 rounded-lg px-3 py-2 text-sm text-[#1E3765] focus:outline-none focus:border-[#F02D65] transition-colors"
                    >
                      {["Freshman", "Sophomore", "Junior", "Senior", "Masters", "PhD Year 1", "PhD Year 2", "PhD Year 3+"].map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-[#605E57] block mb-1">Bio</label>
                  <textarea
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    rows={3}
                    className="w-full bg-[#605E57]/10 border border-[#605E57]/40 rounded-lg px-3 py-2 text-sm text-[#1E3765] focus:outline-none focus:border-[#F02D65] transition-colors resize-none"
                  />
                </div>
              </div>
            )}

            {/* Tags */}
            {!editing && (
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[#605E57]/40">
                {state.selectedKeywords.slice(0, 8).map(kw => (
                  <span key={kw} className="text-xs bg-[#F02D65]/10 text-[#F02D65]/80 border border-[#F02D65]/20 px-2.5 py-0.5 rounded-full">
                    {kw}
                  </span>
                ))}
                {state.selectedKeywords.length > 8 && (
                  <span className="text-xs text-[#605E57]/70">+{state.selectedKeywords.length - 8} more</span>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Activity stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {activityStats.map(stat => (
            <div key={stat.label} className={`${stat.bg} border ${stat.border} rounded-xl p-3 text-center`}>
              <div className={`${stat.color} flex justify-center mb-1.5`}>{stat.icon}</div>
              <div className="text-xl font-bold text-[#1E3765]">{stat.value}</div>
              <div className="text-xs text-[#605E57]/70">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white p-1 rounded-xl w-fit mb-5">
          {(["profile", "interests", "activity"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm px-4 py-2 rounded-lg capitalize transition-all ${
                activeTab === tab ? "bg-[#F02D65] text-[#1E3765] shadow" : "text-[#605E57] hover:text-[#1E3765]"
              }`}
            >
              {tab === "profile" ? "Settings" : tab === "interests" ? "Interests" : "Activity"}
            </button>
          ))}
        </div>

        {/* Profile / Settings tab */}
        {activeTab === "profile" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {/* Notification preferences */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-4 flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#F02D65]" />
                Notifications
              </h3>
              <div className="space-y-3">
                {[
                  { label: "New connection requests", desc: "When someone connects with you" },
                  { label: "Meeting confirmations", desc: "When a meeting is confirmed" },
                  { label: "Event reminders", desc: "24 hours before saved events" },
                  { label: "Weekly match digest", desc: "New profiles matching your interests" },
                ].map((notif, i) => (
                  <div key={notif.label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#1E3765]">{notif.label}</p>
                      <p className="text-xs text-[#605E57]/70">{notif.desc}</p>
                    </div>
                    <button
                      className={`w-10 h-5.5 rounded-full relative transition-all ${i !== 2 ? "bg-[#F02D65]" : "bg-[#605E57]/15"}`}
                      style={{ width: 40, height: 22 }}
                    >
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all shadow ${i !== 2 ? "left-5" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-4 flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#605E57]" />
                Account & Privacy
              </h3>
              <div className="space-y-2">
                {[
                  { label: "Profile visibility", value: "All Nexus users" },
                  { label: "Show GPA", value: "Hidden" },
                  { label: "Email visibility", value: "Connections only" },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-3 bg-[#605E57]/10 rounded-xl">
                    <span className="text-sm text-[#1E3765]/70">{item.label}</span>
                    <span className="text-xs text-[#605E57]/70">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Interests tab */}
        {activeTab === "interests" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[#1E3765] flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#F02D65]" />
                  Research Interests
                  <span className="ml-1 text-xs bg-[#F02D65]/10 text-[#F02D65]/80 px-2 py-0.5 rounded-full">
                    {localKeywords.length} selected
                  </span>
                </h3>
                {!editingKeywords ? (
                  <button
                    onClick={() => setEditingKeywords(true)}
                    className="flex items-center gap-1.5 text-xs text-[#F02D65] hover:text-[#F02D65]/80 border border-[#F02D65]/30 hover:border-[#F02D65]/50 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <Edit3 className="w-3 h-3" />
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setLocalKeywords(state.selectedKeywords); setEditingKeywords(false); }}
                      className="text-xs text-[#605E57] hover:text-[#1E3765] border border-[#605E57]/50 px-3 py-1.5 rounded-lg transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveKeywords}
                      disabled={localKeywords.length < 3}
                      className="flex items-center gap-1.5 text-xs bg-[#F02D65] hover:bg-[#F02D65]/80 disabled:opacity-50 text-[#1E3765] px-3 py-1.5 rounded-lg transition-all"
                    >
                      <Save className="w-3 h-3" />
                      Save
                    </button>
                  </div>
                )}
              </div>

              {!editingKeywords ? (
                <div className="flex flex-wrap gap-2">
                  {state.selectedKeywords.map(kw => (
                    <span key={kw} className="flex items-center gap-1.5 text-sm bg-[#F02D65]/10 text-[#F02D65]/80 border border-[#F02D65]/30 px-3 py-1.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      {kw}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="space-y-5 max-h-96 overflow-y-auto pr-1">
                  {KEYWORD_CATEGORIES.map(cat => (
                    <div key={cat.label}>
                      <p className="text-xs text-[#605E57]/70 uppercase tracking-wider mb-2">{cat.label}</p>
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map(kw => {
                          const selected = localKeywords.includes(kw);
                          return (
                            <button
                              key={kw}
                              onClick={() => toggleKeyword(kw)}
                              className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border transition-all ${
                                selected
                                  ? "bg-[#F02D65] border-[#F02D65] text-[#1E3765]"
                                  : "bg-[#605E57]/10 border-[#605E57]/40 text-[#1E3765]/70 hover:border-[#605E57]/60"
                              }`}
                            >
                              {selected && <CheckCircle2 className="w-3 h-3" />}
                              {kw}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-[#605E57]/70 pt-2">
                    <span className="text-[#F02D65] font-medium">{localKeywords.length}</span> selected · minimum 3 required
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Activity tab */}
        {activeTab === "activity" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {/* Connections */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#1E3765] flex items-center gap-2">
                  <Heart className="w-4 h-4 text-pink-400" />
                  My Connections
                </h3>
                <button
                  onClick={() => navigate("/app/matches")}
                  className="text-xs text-[#F02D65] hover:text-[#F02D65]/80 transition-colors"
                >
                  View all →
                </button>
              </div>
              {matchedProfiles.length === 0 ? (
                <p className="text-sm text-[#605E57]/70 text-center py-4">No connections yet. Start discovering!</p>
              ) : (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {matchedProfiles.map(p => (
                    <button
                      key={p.id}
                      onClick={() => navigate(`/app/profile/${p.id}`)}
                      className="flex-shrink-0 flex flex-col items-center gap-1.5 group"
                    >
                      <div className="relative">
                        <img
                          src={p.avatar}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#605E57]/30 group-hover:ring-[#F02D65]/50 transition-all"
                        />
                        <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full ring-2 ring-white ${p.role === "professor" ? "bg-[#F02D65]" : "bg-amber-500"}`} />
                      </div>
                      <p className="text-xs text-[#605E57] group-hover:text-[#1E3765] transition-colors w-14 text-center leading-tight truncate">
                        {p.name.split(" ")[1] || p.name.split(" ")[0]}
                      </p>
                    </button>
                  ))}
                  <button
                    onClick={() => navigate("/app/discover")}
                    className="flex-shrink-0 flex flex-col items-center gap-1.5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#605E57]/10 border border-dashed border-[#605E57]/50 hover:border-[#F02D65]/50 flex items-center justify-center transition-all">
                      <Plus className="w-5 h-5 text-[#605E57]/70" />
                    </div>
                    <p className="text-xs text-[#605E57]/70 w-14 text-center">Discover</p>
                  </button>
                </div>
              )}
            </div>

            {/* Recent meetings */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#1E3765] flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-[#F02D65]" />
                  Recent Meetings
                </h3>
                <button
                  onClick={() => navigate("/app/calendar")}
                  className="text-xs text-[#F02D65] hover:text-[#F02D65]/80 transition-colors"
                >
                  View calendar →
                </button>
              </div>
              <div className="space-y-2">
                {state.meetingRequests.slice(0, 3).map(req => (
                  <div key={req.id} className="flex items-center gap-3 p-3 bg-[#605E57]/10 rounded-xl">
                    <img src={req.profileAvatar} alt={req.profileName} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#1E3765] truncate">{req.profileName}</p>
                      <p className="text-xs text-[#605E57]/70">
                        {new Date(req.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {req.time} · {req.duration}m
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      req.status === "confirmed"
                        ? "bg-[#53A274]/10 text-[#53A274] border border-[#53A274]/20"
                        : req.status === "pending"
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}>
                      {req.status}
                    </span>
                  </div>
                ))}
                {state.meetingRequests.length === 0 && (
                  <p className="text-sm text-[#605E57]/70 text-center py-4">No meeting requests yet</p>
                )}
              </div>
            </div>

            {/* Saved events */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#1E3765] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#F02D65]" />
                  Saved Events
                </h3>
                <button
                  onClick={() => navigate("/app/events")}
                  className="text-xs text-[#F02D65] hover:text-[#F02D65]/80 transition-colors"
                >
                  Browse events →
                </button>
              </div>
              {state.likedEventIds.size === 0 ? (
                <p className="text-sm text-[#605E57]/70 text-center py-4">No events saved yet</p>
              ) : (
                <p className="text-sm text-[#605E57]">
                  <span className="text-[#1E3765] font-semibold">{state.likedEventIds.size}</span> events saved to your calendar.{" "}
                  <button onClick={() => navigate("/app/matches")} className="text-[#F02D65] hover:text-[#F02D65]/80 transition-colors">
                    View in My Network →
                  </button>
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}