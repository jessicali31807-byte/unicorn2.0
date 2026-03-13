import { useState } from "react";
import { useSearchParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  CalendarDays, Clock, MapPin, Check, X, Plus, ChevronLeft, ChevronRight,
  Video, User, Users, MessageSquare, Building2
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { MeetingRequest, professors, alumni } from "../data/mockData";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 8am - 7pm

const WEEK_EVENTS = [
  { day: 0, hour: 14, duration: 2, title: "Dr. James Chen – Office Hours", type: "confirmed", color: "bg-[#53A274]/20 border-[#53A274]/40 text-[#53A274]" },
  { day: 2, hour: 10, duration: 1, title: "Study Group – ML Project", type: "personal", color: "bg-blue-500/20 border-blue-500/40 text-blue-300" },
  { day: 3, hour: 15, duration: 1, title: "Dr. Sarah Mitchell – OH", type: "pending", color: "bg-amber-500/20 border-amber-500/40 text-amber-300" },
  { day: 4, hour: 9, duration: 2, title: "NeurIPS Workshop (Virtual)", type: "event", color: "bg-[#F02D65]/20 border-[#F02D65]/40 text-[#F02D65]/80" },
];

function BookingModal({
  profileId,
  onClose,
  onBook,
}: {
  profileId: string;
  onClose: () => void;
  onBook: (req: MeetingRequest) => void;
}) {
  const allProfiles = [...professors, ...alumni];
  const profile = allProfiles.find(p => p.id === profileId);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [meetingType, setMeetingType] = useState<"one_on_one" | "office_hours">("one_on_one");
  const [message, setMessage] = useState("");
  const [duration, setDuration] = useState(30);

  if (!profile) return null;

  const officeHours = profile.officeHours;

  function handleSubmit() {
    if (!selectedSlot) return;
    const [day, time] = selectedSlot.split("@");
    const req: MeetingRequest = {
      id: `req-${Date.now()}`,
      profileId: profile!.id,
      profileName: profile!.name,
      profileAvatar: profile!.avatar,
      date: "2026-03-25",
      time: time,
      duration,
      type: meetingType,
      message,
      status: "pending",
      location: officeHours.find(oh => oh.day === day)?.location || "TBD",
    };
    onBook(req);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E3765]/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white border border-[#605E57]/50 rounded-2xl w-full max-w-lg overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center gap-4 p-5 border-b border-[#605E57]/40">
          <img src={profile.avatar} alt={profile.name} className="w-12 h-12 rounded-xl object-cover" />
          <div className="flex-1">
            <h3 className="text-[#1E3765] font-semibold">{profile.name}</h3>
            <p className="text-[#605E57] text-sm">
              {profile.role === "professor"
                ? `${(profile as typeof professors[0]).title} · ${(profile as typeof professors[0]).department}`
                : `${(profile as typeof alumni[0]).jobTitle} @ ${(profile as typeof alumni[0]).company}`}
            </p>
          </div>
          <button onClick={onClose} className="text-[#605E57]/70 hover:text-[#1E3765] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[60vh] overflow-y-auto">
          {/* Meeting type */}
          <div>
            <p className="text-xs text-[#605E57] uppercase tracking-wider mb-2">Meeting type</p>
            <div className="grid grid-cols-2 gap-2">
              {(["one_on_one", "office_hours"] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setMeetingType(t)}
                  className={`flex items-center gap-2 p-3 rounded-xl border text-sm transition-all ${
                    meetingType === t ? "bg-[#F02D65]/10 border-[#F02D65]/40 text-[#F02D65]/80" : "border-[#605E57]/50 text-[#605E57] hover:border-[#605E57]/50"
                  }`}
                >
                  {t === "one_on_one" ? <User className="w-4 h-4" /> : <Users className="w-4 h-4" />}
                  {t === "one_on_one" ? "1-on-1 Meeting" : "Office Hours"}
                </button>
              ))}
            </div>
          </div>

          {/* Available slots */}
          <div>
            <p className="text-xs text-[#605E57] uppercase tracking-wider mb-2">Available times</p>
            <div className="space-y-2">
              {officeHours.map((oh, i) => {
                const slotKey = `${oh.day}@${oh.startTime}`;
                const isSelected = selectedSlot === slotKey;
                return (
                  <button
                    key={i}
                    onClick={() => setSelectedSlot(slotKey)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-sm transition-all ${
                      isSelected ? "bg-[#F02D65]/10 border-[#F02D65]/40 text-[#1E3765]" : "border-[#605E57]/50 text-[#1E3765]/70 hover:border-[#605E57]/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? "bg-[#F02D65]" : "bg-[#605E57]/15"}`}>
                        {oh.type === "virtual" ? <Video className="w-3.5 h-3.5" /> : <Building2 className="w-3.5 h-3.5" />}
                      </div>
                      <div className="text-left">
                        <p className="font-medium">{oh.day}</p>
                        <p className="text-xs text-[#605E57]">{oh.startTime} – {oh.endTime}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        oh.type === "virtual" ? "bg-blue-500/10 text-blue-400" : "bg-[#605E57]/15 text-[#605E57]"
                      }`}>
                        {oh.type === "virtual" ? "Virtual" : oh.type === "office_hours" ? "In Person" : "By Appt"}
                      </span>
                      {oh.location && <p className="text-xs text-[#605E57]/70 mt-0.5">{oh.location}</p>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration */}
          <div>
            <p className="text-xs text-[#605E57] uppercase tracking-wider mb-2">Duration</p>
            <div className="flex gap-2">
              {[15, 30, 45, 60].map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`flex-1 py-2 rounded-lg border text-sm transition-all ${
                    duration === d ? "bg-[#F02D65] border-[#F02D65] text-[#1E3765]" : "border-[#605E57]/50 text-[#605E57] hover:border-[#605E57]/50"
                  }`}
                >
                  {d}m
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <p className="text-xs text-[#605E57] uppercase tracking-wider mb-2">Message (optional)</p>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={3}
              placeholder="Introduce yourself and explain what you'd like to discuss..."
              className="w-full bg-white border border-[#605E57]/40 rounded-xl px-4 py-2.5 text-sm text-[#1E3765] placeholder:text-[#605E57]/70 focus:outline-none focus:border-[#F02D65] transition-colors resize-none"
            />
          </div>
        </div>

        <div className="p-5 border-t border-[#605E57]/40 flex gap-3">
          <button onClick={onClose} className="flex-1 border border-[#605E57]/50 text-[#605E57] hover:text-[#1E3765] py-2.5 rounded-xl text-sm transition-colors">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedSlot}
            className="flex-1 bg-gradient-to-r from-[#F02D65] to-[#F02D65] hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed text-[#1E3765] py-2.5 rounded-xl text-sm font-medium transition-all"
          >
            Send Request
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function CalendarPage() {
  const { state, dispatch, getMatchedProfiles } = useApp();
  const [searchParams] = useSearchParams();
  const bookId = searchParams.get("book");
  const [showBooking, setShowBooking] = useState<string | null>(bookId);
  const [weekOffset, setWeekOffset] = useState(0);

  const meetings = state.meetingRequests;
  const matchedProfiles = getMatchedProfiles();

  const today = new Date(2026, 2, 13); // March 13 2026
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1 + weekOffset * 7);

  const weekDates = DAYS.map((_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  function formatDate(d: Date) {
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  const statusColors = {
    confirmed: { bg: "bg-[#53A274]/10", border: "border-[#53A274]/30", text: "text-[#53A274]", badge: "bg-[#53A274]" },
    pending: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400", badge: "bg-amber-500" },
    declined: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", badge: "bg-red-500" },
  };

  function handleBook(req: MeetingRequest) {
    dispatch({ type: "ADD_MEETING_REQUEST", payload: req });
  }

  const upcoming = meetings.filter(m => m.status !== "declined");
  const confirmed = meetings.filter(m => m.status === "confirmed");
  const pending = meetings.filter(m => m.status === "pending");

  return (
    <div className="min-h-screen bg-white p-4 lg:p-8 pb-24 lg:pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#1E3765]">Schedule</h1>
            <p className="text-[#605E57] text-sm mt-0.5">Manage your meetings and office hours</p>
          </div>
          <button
            onClick={() => setShowBooking(matchedProfiles[0]?.id || null)}
            className="flex items-center gap-2 bg-[#F02D65] hover:bg-[#F02D65]/80 text-[#1E3765] px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Book Meeting
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Upcoming", value: upcoming.length, color: "text-[#F02D65]" },
            { label: "Confirmed", value: confirmed.length, color: "text-[#53A274]" },
            { label: "Pending", value: pending.length, color: "text-amber-400" },
          ].map(stat => (
            <div key={stat.label} className="bg-white border border-[#605E57]/40 rounded-xl p-4 text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-[#605E57]/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Weekly calendar */}
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#605E57]/40 rounded-2xl overflow-hidden">
              {/* Week navigation */}
              <div className="flex items-center justify-between p-4 border-b border-[#605E57]/40">
                <button
                  onClick={() => setWeekOffset(w => w - 1)}
                  className="w-8 h-8 flex items-center justify-center text-[#605E57] hover:text-[#1E3765] hover:bg-[#605E57]/10 rounded-lg transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="text-center">
                  <p className="text-sm font-semibold text-[#1E3765]">
                    {formatDate(weekDates[0])} – {formatDate(weekDates[6])}
                  </p>
                  <p className="text-xs text-[#605E57]/70">
                    {weekOffset === 0 ? "This week" : weekOffset === 1 ? "Next week" : weekOffset === -1 ? "Last week" : `Week ${weekOffset > 0 ? "+" : ""}${weekOffset}`}
                  </p>
                </div>
                <button
                  onClick={() => setWeekOffset(w => w + 1)}
                  className="w-8 h-8 flex items-center justify-center text-[#605E57] hover:text-[#1E3765] hover:bg-[#605E57]/10 rounded-lg transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-8 border-b border-[#605E57]/40">
                <div className="p-2 text-xs text-[#605E57]/50" />
                {DAYS.map((day, i) => {
                  const d = weekDates[i];
                  const isToday = d.toDateString() === today.toDateString();
                  return (
                    <div key={day} className={`p-2 text-center border-l border-[#605E57]/30 ${isToday ? "bg-[#F02D65]/10" : ""}`}>
                      <p className="text-xs text-[#605E57]/70">{day}</p>
                      <p className={`text-sm font-semibold ${isToday ? "text-[#F02D65]" : "text-[#1E3765]"}`}>{d.getDate()}</p>
                    </div>
                  );
                })}
              </div>

              {/* Time grid */}
              <div className="overflow-y-auto" style={{ maxHeight: 400 }}>
                {HOURS.map(hour => (
                  <div key={hour} className="grid grid-cols-8 border-b border-[#605E57]/20 min-h-[48px]">
                    <div className="px-2 py-1 text-xs text-[#605E57]/50 text-right pr-3 pt-2">
                      {hour}:00
                    </div>
                    {DAYS.map((_, dayIdx) => {
                      const event = WEEK_EVENTS.find(e => e.day === dayIdx && e.hour === hour);
                      return (
                        <div key={dayIdx} className="border-l border-[#605E57]/20 relative p-0.5">
                          {event && (
                            <div className={`${event.color} border rounded-md px-1.5 py-1 text-xs leading-tight absolute inset-0.5`}
                              style={{ height: `${event.duration * 48 - 4}px`, zIndex: 1 }}>
                              <p className="font-medium truncate text-[11px]">{event.title}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Meetings sidebar */}
          <div className="w-full lg:w-80 flex-shrink-0 space-y-4">
            {/* Quick book */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-4">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-3">Quick Book</h3>
              <div className="space-y-2">
                {matchedProfiles.slice(0, 3).map(p => (
                  <button
                    key={p.id}
                    onClick={() => setShowBooking(p.id)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#605E57]/10 transition-all text-left"
                  >
                    <img src={p.avatar} alt={p.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#1E3765] font-medium truncate">{p.name}</p>
                      <p className="text-xs text-[#605E57] capitalize">{p.role}</p>
                    </div>
                    <Plus className="w-4 h-4 text-[#F02D65]" />
                  </button>
                ))}
              </div>
            </div>

            {/* Meeting requests */}
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-4">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-3">Meeting Requests</h3>
              {meetings.length === 0 ? (
                <p className="text-sm text-[#605E57]/70 text-center py-4">No meeting requests yet</p>
              ) : (
                <div className="space-y-3">
                  {meetings.map(meeting => {
                    const colors = statusColors[meeting.status];
                    return (
                      <div key={meeting.id} className={`${colors.bg} border ${colors.border} rounded-xl p-3`}>
                        <div className="flex items-start gap-3">
                          <img src={meeting.profileAvatar} alt={meeting.profileName} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <p className="text-sm text-[#1E3765] font-medium truncate">{meeting.profileName}</p>
                              <span className={`w-2 h-2 rounded-full ${colors.badge} flex-shrink-0`} />
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#605E57] mb-1">
                              <CalendarDays className="w-3 h-3" />
                              {new Date(meeting.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                              <Clock className="w-3 h-3" />
                              {meeting.time}
                              <span>· {meeting.duration}m</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-[#605E57]">
                              <MapPin className="w-3 h-3" />
                              <span className="truncate">{meeting.location}</span>
                            </div>
                            <span className={`inline-block text-xs ${colors.text} capitalize mt-1.5 font-medium`}>
                              {meeting.status}
                            </span>
                          </div>
                        </div>
                        {meeting.message && (
                          <p className="text-xs text-[#605E57] mt-2 line-clamp-2 pl-12">"{meeting.message}"</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking modal */}
      <AnimatePresence>
        {showBooking && (
          <BookingModal
            profileId={showBooking}
            onClose={() => setShowBooking(null)}
            onBook={handleBook}
          />
        )}
      </AnimatePresence>
    </div>
  );
}