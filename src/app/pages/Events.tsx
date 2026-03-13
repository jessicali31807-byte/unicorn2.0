import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, MapPin, Users, Calendar, Clock, Star, Search, ExternalLink } from "lucide-react";
import { useApp } from "../context/AppContext";
import { AcademicEvent } from "../data/mockData";

const EVENT_TYPES = ["all", "hackathon", "networking", "seminar", "workshop", "career_fair"] as const;
type FilterType = typeof EVENT_TYPES[number];

// Pastel tint chips used on white background cards
const typeChipColors: Record<string, { bg: string; text: string; border: string }> = {
  hackathon:   { bg: "bg-orange-50",     text: "text-orange-600",  border: "border-orange-200"    },
  networking:  { bg: "bg-blue-50",        text: "text-blue-600",    border: "border-blue-200"      },
  seminar:     { bg: "bg-[#F02D65]/10",   text: "text-[#F02D65]",   border: "border-[#F02D65]/25"  },
  workshop:    { bg: "bg-teal-50",        text: "text-teal-600",    border: "border-teal-200"      },
  career_fair: { bg: "bg-[#1E3765]/8",    text: "text-[#1E3765]",   border: "border-[#1E3765]/20"  },
};

// Solid badges overlaid on images — always white text
const typeBadgeBg: Record<string, string> = {
  hackathon:   "bg-orange-500",
  networking:  "bg-blue-500",
  seminar:     "bg-[#F02D65]",
  workshop:    "bg-teal-500",
  career_fair: "bg-[#1E3765]",
};

export default function Events() {
  const { state, dispatch, allEvents } = useApp();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [sortBy, setSortBy] = useState<"match" | "date" | "spots">("match");
  const [selectedEvent, setSelectedEvent] = useState<AcademicEvent | null>(null);

  const filtered = allEvents
    .filter(e => {
      if (typeFilter !== "all" && e.type !== typeFilter) return false;
      if (search &&
        !e.title.toLowerCase().includes(search.toLowerCase()) &&
        !e.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
      ) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "match") return (b.matchScore || 0) - (a.matchScore || 0);
      if (sortBy === "date")  return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "spots") return a.spotsRemaining - b.spotsRemaining;
      return 0;
    });

  function toggleEvent(id: string, e?: React.MouseEvent) {
    e?.stopPropagation();
    if (state.likedEventIds.has(id)) {
      dispatch({ type: "UNLIKE_EVENT", payload: id });
    } else {
      dispatch({ type: "LIKE_EVENT", payload: id });
    }
  }

  function selectEvent(event: AcademicEvent) {
    setSelectedEvent(prev => (prev?.id === event.id ? null : event));
  }

  return (
    <div className="min-h-screen bg-white p-4 lg:p-8 pb-24 lg:pb-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E3765]">Events</h1>
          <p className="text-[#605E57] text-sm mt-0.5">Hackathons, seminars & networking matched to your interests</p>
        </div>

        {/* Search + sort */}
        <div className="flex flex-col md:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605E57]/60" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search events, topics..."
              className="w-full bg-white border border-[#605E57]/40 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#1E3765] placeholder:text-[#605E57]/60 focus:outline-none focus:border-[#F02D65] transition-colors"
            />
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as "match" | "date" | "spots")}
            className="bg-white border border-[#605E57]/40 rounded-xl px-4 py-2.5 text-sm text-[#1E3765] focus:outline-none focus:border-[#F02D65] transition-colors"
          >
            <option value="match">Sort: Best match</option>
            <option value="date">Sort: Upcoming first</option>
            <option value="spots">Sort: Least spots left</option>
          </select>
        </div>

        {/* Type filter pills */}
        <div className="flex gap-2 flex-wrap mb-6 overflow-x-auto pb-1">
          {EVENT_TYPES.map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`flex-shrink-0 text-sm px-3.5 py-1.5 rounded-full border capitalize transition-all ${
                typeFilter === t
                  ? "bg-[#F02D65] border-[#F02D65] text-white font-medium"
                  : "border-[#605E57]/40 text-[#605E57] hover:border-[#F02D65]/50 hover:text-[#F02D65]"
              }`}
            >
              {t === "all" ? "All Events" : t.replace("_", " ")}
            </button>
          ))}
        </div>

        <div className="flex gap-6 items-start">

          {/* Events list */}
          <div className={`min-w-0 transition-all duration-300 ${selectedEvent ? "hidden lg:block lg:flex-1" : "flex-1"}`}>
            {filtered.length === 0 && (
              <div className="text-center py-16">
                <Zap className="w-10 h-10 text-[#605E57]/40 mx-auto mb-3" />
                <p className="text-[#605E57]">No events match your filters.</p>
              </div>
            )}

            <div className="space-y-3">
              {filtered.map((event) => {
                const liked        = state.likedEventIds.has(event.id);
                const spotsPercent = ((event.spotsTotal - event.spotsRemaining) / event.spotsTotal) * 100;
                const isSelected   = selectedEvent?.id === event.id;

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    onClick={() => selectEvent(event)}
                    className={`bg-white border rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-sm ${
                      isSelected
                        ? "border-[#F02D65]/50 ring-1 ring-[#F02D65]/20"
                        : "border-[#605E57]/30 hover:border-[#605E57]/50"
                    }`}
                  >
                    <div className="flex">
                      {/* Thumbnail */}
                      <div className="w-32 h-32 flex-shrink-0 relative overflow-hidden">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/25" />
                        {/* Solid badge on image — white text */}
                        <span className={`absolute bottom-2 left-2 ${typeBadgeBg[event.type]} text-white text-xs font-semibold px-2 py-0.5 rounded-full capitalize`}>
                          {event.type.replace("_", " ")}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-4 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="text-[#1E3765] font-semibold text-sm leading-tight">{event.title}</h3>
                          {event.matchScore && (
                            /* Magenta badge — white text */
                            <span className="flex-shrink-0 text-xs bg-[#F02D65] text-white px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                              <Star className="w-2.5 h-2.5" />
                              {event.matchScore}%
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#605E57] mb-2">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {event.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {event.isVirtual ? "Virtual" : event.location.split(",")[0]}
                          </span>
                        </div>

                        {/* Tag chips */}
                        <div className="flex flex-wrap gap-1 mb-2">
                          {event.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs bg-[#1E3765]/8 text-[#1E3765] border border-[#1E3765]/12 px-2 py-0.5 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          {/* Spots bar */}
                          <div className="flex items-center gap-2 text-xs text-[#605E57]">
                            <Users className="w-3 h-3" />
                            {event.spotsRemaining} spots left
                            <div className="w-16 h-1.5 bg-[#605E57]/15 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${spotsPercent > 80 ? "bg-red-400" : spotsPercent > 50 ? "bg-amber-400" : "bg-[#53A274]"}`}
                                style={{ width: `${spotsPercent}%` }}
                              />
                            </div>
                          </div>
                          {/* Save button */}
                          <button
                            onClick={e => toggleEvent(event.id, e)}
                            className={`text-xs px-3 py-1 rounded-lg border transition-all ${
                              liked
                                ? "bg-[#53A274]/10 border-[#53A274]/30 text-[#53A274]"
                                : "border-[#605E57]/40 text-[#605E57] hover:border-[#F02D65]/40 hover:text-[#F02D65]"
                            }`}
                          >
                            {liked ? "✓ Saved" : "Save"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Detail panel — AnimatePresence prevents layout glitch on open/close */}
          <AnimatePresence mode="wait">
            {selectedEvent && (
              <motion.div
                key={selectedEvent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full lg:w-96 flex-shrink-0"
              >
                <div className="bg-white border border-[#605E57]/30 rounded-2xl overflow-hidden sticky top-4 shadow-sm">

                  {/* Hero image */}
                  <div className="relative h-48">
                    <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Close button — white text on dark overlay */}
                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="absolute top-3 right-3 bg-black/40 hover:bg-black/60 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors"
                    >
                      ✕
                    </button>

                    {/* Badge + title on dark gradient → white text */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className={`${typeBadgeBg[selectedEvent.type]} text-white text-xs font-semibold px-2.5 py-1 rounded-full capitalize`}>
                        {selectedEvent.type.replace("_", " ")}
                      </span>
                      <h3 className="text-white font-bold mt-2 leading-tight">{selectedEvent.title}</h3>
                    </div>
                  </div>

                  <div className="p-5">
                    {/* Info grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {[
                        { label: "Date",       value: new Date(selectedEvent.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) },
                        { label: "Time",       value: `${selectedEvent.time} – ${selectedEvent.endTime}` },
                        { label: "Location",   value: selectedEvent.isVirtual ? "Virtual (Zoom)" : selectedEvent.location },
                        { label: "Spots left", value: `${selectedEvent.spotsRemaining} / ${selectedEvent.spotsTotal}` },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-[#605E57]/8 rounded-xl p-3">
                          <p className="text-xs text-[#605E57] mb-1">{label}</p>
                          <p className="text-sm text-[#1E3765] font-medium">{value}</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-[#605E57] text-sm leading-relaxed mb-4">{selectedEvent.description}</p>

                    {/* Topics */}
                    <div className="mb-4">
                      <p className="text-xs text-[#605E57] uppercase tracking-wider mb-2">Topics covered</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedEvent.tags.map(tag => (
                          <span key={tag} className="text-xs bg-[#F02D65]/10 text-[#F02D65] border border-[#F02D65]/20 px-2.5 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-[#605E57] mb-1">Organized by</p>
                    <p className="text-sm text-[#1E3765] mb-4">{selectedEvent.organizer}</p>

                    {selectedEvent.registrationDeadline && (
                      <p className="text-xs text-amber-500 mb-4">
                        ⏰ Registration deadline:{" "}
                        {new Date(selectedEvent.registrationDeadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    )}

                    {/* CTA — saved = green tint, unsaved = solid magenta with white text */}
                    <button
                      onClick={() => toggleEvent(selectedEvent.id)}
                      className={`w-full py-3 rounded-xl text-sm font-medium transition-all ${
                        state.likedEventIds.has(selectedEvent.id)
                          ? "bg-[#53A274]/12 border border-[#53A274]/35 text-[#53A274] hover:bg-[#53A274]/20"
                          : "bg-[#F02D65] hover:bg-[#F02D65]/85 text-white"
                      }`}
                    >
                      {state.likedEventIds.has(selectedEvent.id) ? "✓ Saved to my events" : "Register Interest"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}