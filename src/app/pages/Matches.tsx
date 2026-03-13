import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Heart, MessageCircle, CalendarPlus, Star, Building2, BookOpen, Briefcase, ExternalLink, Search } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Professor, Alumni } from "../data/mockData";

export default function Matches() {
  const { state, getMatchedProfiles } = useApp();
  const matched = getMatchedProfiles();
  const likedEventIds = state.likedEventIds;
  const allEvents = useApp().allEvents;
  const likedEvents = allEvents.filter(e => likedEventIds.has(e.id));
  const [tab, setTab] = useState<"connections" | "events">("connections");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = matched.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  const eventTypeColors: Record<string, string> = {
    hackathon: "bg-[#f02d65]",
    networking: "bg-[#1e3765]",
    seminar: "bg-[#53A274]",
    workshop: "bg-[#f02d65]",
    career_fair: "bg-[#53A274]",
  };

  return (
    <div className="min-h-screen bg-white p-4 lg:p-8 pb-24 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-black">Your Network</h1>
          <p className="text-[#605e57] text-sm mt-0.5">{matched.length} connections · {likedEvents.length} events saved</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
          <button
            onClick={() => setTab("connections")}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-all ${tab === "connections" ? "bg-[#1e3765] text-white shadow" : "text-[#605e57] hover:text-black"}`}
          >
            <Heart className="w-4 h-4" />
            Connections ({matched.length})
          </button>
          <button
            onClick={() => setTab("events")}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-all ${tab === "events" ? "bg-[#1e3765] text-white shadow" : "text-[#605e57] hover:text-black"}`}
          >
            <Star className="w-4 h-4" />
            Saved Events ({likedEvents.length})
          </button>
        </div>

        {tab === "connections" && (
          <>
            {/* Search */}
            <div className="relative mb-5">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e57]" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search connections by name or keyword..."
                className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-black placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-[#605e57]" />
                </div>
                <h3 className="text-black font-semibold mb-2">No connections yet</h3>
                <p className="text-[#605e57] text-sm">Go to Discover to connect with professors and alumni.</p>
                <button
                  onClick={() => navigate("/app/discover")}
                  className="mt-4 bg-[#1e3765] hover:bg-[#2a4a8a] text-white px-5 py-2 rounded-xl text-sm transition-colors"
                >
                  Start discovering
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((profile, i) => {
                  const isProfessor = profile.role === "professor";
                  const prof = profile as Professor;
                  const alum = profile as Alumni;
                  return (
                    <motion.div
                      key={profile.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#f02d65] transition-all group shadow-sm"
                    >
                      {/* Header */}
                      <div className="relative h-28 overflow-hidden">
                        <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                        <div className="absolute bottom-3 left-3 flex items-end gap-3">
                          <img
                            src={profile.avatar}
                            alt={profile.name}
                            className="w-12 h-12 rounded-xl object-cover ring-2 ring-gray-200"
                          />
                          <div>
                            <h3 className="text-white font-semibold text-sm leading-tight">{profile.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full mt-0.5 inline-block ${isProfessor ? "bg-[#1e3765]/80 text-white" : "bg-[#53A274]/80 text-white"}`}>
                              {isProfessor ? "Professor" : "Alumni"}
                            </span>
                          </div>
                        </div>
                        <div className="absolute top-3 right-3">
                          <span className="text-xs bg-[#53A274]/90 text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Star className="w-2.5 h-2.5" />
                            {profile.matchScore}%
                          </span>
                        </div>
                      </div>

                      {/* Body */}
                      <div className="p-4">
                        <div className="flex items-center gap-1.5 text-xs text-[#605e57] mb-2">
                          <Building2 className="w-3 h-3" />
                          {profile.university}
                        </div>
                        <p className="text-xs text-[#605e57] mb-2">
                          {isProfessor ? `${prof.title} · ${prof.department}` : `${alum.jobTitle} @ ${alum.company}`}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {profile.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs bg-[#1e3765]/10 text-[#1e3765] border border-[#1e3765]/20 px-2 py-0.5 rounded-full">{tag}</span>
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => navigate(`/app/profile/${profile.id}`)}
                            className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-gray-100 hover:bg-gray-200 text-[#605e57] py-2 rounded-lg transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Profile
                          </button>
                          <button
                            onClick={() => navigate(`/app/calendar?book=${profile.id}`)}
                            className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-[#1e3765]/10 hover:bg-[#1e3765]/20 text-[#1e3765] border border-[#1e3765]/20 py-2 rounded-lg transition-all"
                          >
                            <CalendarPlus className="w-3.5 h-3.5" />
                            Book
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {tab === "events" && (
          <>
            {likedEvents.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="w-7 h-7 text-[#605e57]" />
                </div>
                <h3 className="text-black font-semibold mb-2">No saved events</h3>
                <p className="text-[#605e57] text-sm">Register interest in events from the Discover tab.</p>
                <button
                  onClick={() => navigate("/app/discover")}
                  className="mt-4 bg-[#1e3765] hover:bg-[#2a4a8a] text-white px-5 py-2 rounded-xl text-sm transition-colors"
                >
                  Browse events
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {likedEvents.map((event, i) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 transition-all flex shadow-sm"
                  >
                    <div className="w-24 h-24 flex-shrink-0 relative overflow-hidden">
                      <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30" />
                    </div>
                    <div className="flex-1 p-4 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-black font-semibold text-sm leading-tight">{event.title}</h3>
                        <span className={`${eventTypeColors[event.type]} text-white text-xs px-2 py-0.5 rounded-full flex-shrink-0 capitalize`}>
                          {event.type.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-xs text-[#605e57] mb-2">
                        {new Date(event.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} · {event.time} · {event.isVirtual ? "Virtual" : event.location}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {event.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs bg-gray-100 text-[#605e57] px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}