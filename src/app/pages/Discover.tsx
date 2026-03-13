import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import {
  X, Heart, Star, MapPin, BookOpen, Users, ExternalLink,
  ChevronDown, Building2, GraduationCap, Briefcase, Zap, SlidersHorizontal, Filter, FlaskConical
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { Professor, Alumni, FilterCategory } from "../data/mockData";
import { UnicornMatch } from "../components/UnicornMatch";

type Profile = Professor | Alumni;

// Palette
// #1E3765 Twilight Indigo  — primary dark, headings
// #FFFFFF White            — backgrounds, text on dark fills
// #F02D65 Magenta Bloom    — primary CTA / accent
// #605E57 Charcoal         — borders, muted text
// #53A274 Jungle Green     — success / confirmed

function MatchBadge({ score }: { score: number }) {
  const bg = score >= 90 ? "bg-[#53A274]" : score >= 75 ? "bg-[#1E3765]" : "bg-[#F02D65]";
  return (
    <div className={`inline-flex items-center gap-1 ${bg} text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-lg`}>
      <Star className="w-3 h-3" />
      {score}% match
    </div>
  );
}

function ProfileCard({
  profile,
  isTop,
  stackOffset,
  onSwipe,
}: {
  profile: Profile;
  isTop: boolean;
  stackOffset: number;
  onSwipe?: (dir: "left" | "right") => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [0, 80], [0, 1]);
  const passOpacity = useTransform(x, [-80, 0], [1, 0]);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  async function handleDragEnd(_: unknown, info: { offset: { x: number } }) {
    if (!isTop) return;
    const threshold = 110;
    if (info.offset.x > threshold) {
      await animate(x, 600, { duration: 0.3 });
      onSwipe?.("right");
    } else if (info.offset.x < -threshold) {
      await animate(x, -600, { duration: 0.3 });
      onSwipe?.("left");
    } else {
      animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
    }
  }

  const isProfessor = profile.role === "professor";
  const prof = profile as Professor;
  const alum = profile as Alumni;

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? opacity : 1,
        scale: 1 - stackOffset * 0.04,
        y: stackOffset * 12,
        zIndex: 10 - stackOffset,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 bg-white border border-[#605E57]/30 rounded-3xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
    >
      {/* Like / Pass overlays */}
      {isTop && (
        <>
          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute top-6 left-6 z-20 bg-[#53A274] text-white font-black text-2xl px-4 py-1.5 rounded-xl border-4 border-[#53A274]/60 rotate-[-15deg] shadow-xl"
          >
            CONNECT
          </motion.div>
          <motion.div
            style={{ opacity: passOpacity }}
            className="absolute top-6 right-6 z-20 bg-red-500 text-white font-black text-2xl px-4 py-1.5 rounded-xl border-4 border-red-400 rotate-[15deg] shadow-xl"
          >
            PASS
          </motion.div>
        </>
      )}

      {/* Card header image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Role badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full text-white ${
            isProfessor ? "bg-[#F02D65]" : "bg-[#53A274]"
          }`}>
            {isProfessor ? "Professor" : "Alumni"}
          </span>
        </div>

        {/* Match score */}
        <div className="absolute top-4 right-4">
          <MatchBadge score={profile.matchScore || 80} />
        </div>

        {/* Name overlay — sits on dark gradient so white text is fine */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white text-xl font-bold leading-tight">{profile.name}</h3>
          <p className="text-white/70 text-sm">
            {isProfessor ? `${prof.title} · ${prof.department}` : `${alum.jobTitle} @ ${alum.company}`}
          </p>
          <div className="flex items-center gap-1 mt-1 text-white/60 text-xs">
            <Building2 className="w-3 h-3" />
            {profile.university}
          </div>
        </div>
      </div>

      {/* Card body — white background, dark text */}
      <div className="p-5 overflow-y-auto" style={{ maxHeight: "calc(100% - 13rem)" }}>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {profile.tags.slice(0, 4).map(tag => (
            <span key={tag} className="text-xs bg-[#F02D65]/10 text-[#F02D65] border border-[#F02D65]/25 px-2.5 py-0.5 rounded-full font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Bio */}
        <p className="text-[#605E57] text-sm leading-relaxed mb-3 line-clamp-3">{profile.bio}</p>

        {/* Professor specifics */}
        {isProfessor && (
          <div className="space-y-2">
            <div className="flex items-center gap-4 text-sm text-[#605E57]">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#F02D65]" />
                {prof.publications} publications
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-500" />
                h-index {prof.hIndex}
              </span>
            </div>
            <div>
              <p className="text-xs text-[#605E57]/70 mb-1.5">Research topics</p>
              <div className="flex flex-wrap gap-1">
                {prof.researchTopics.slice(0, 3).map(t => (
                  <span key={t} className="text-xs bg-[#1E3765]/8 text-[#1E3765] border border-[#1E3765]/15 px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Alumni specifics */}
        {!isProfessor && alum.opportunities.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-2">
            <p className="text-xs font-semibold text-amber-700 mb-1">Open Opportunity</p>
            <p className="text-xs text-amber-600">{alum.opportunities[0].title}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Discover() {
  const { state, dispatch, getFilteredProfiles, allEvents } = useApp();
  const [tab, setTab] = useState<"people" | "events">("people");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [showUnicorn, setShowUnicorn] = useState(false);
  const navigate = useNavigate();

  const profiles = getFilteredProfiles();
  const remaining = profiles.slice(currentIdx);

  function handleSwipe(profileId: string, dir: "left" | "right") {
    if (dir === "right") {
      dispatch({ type: "LIKE_PROFILE", payload: profileId });
      // Show unicorn animation on match!
      setShowUnicorn(true);
    } else {
      dispatch({ type: "PASS_PROFILE", payload: profileId });
    }
    setCurrentIdx(i => i + 1);
  }

  const eventMatchFilter = (e: typeof allEvents[0]) =>
    e.tags.some(t => state.selectedKeywords.includes(t));

  const matchedEvents = allEvents.filter(eventMatchFilter).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

  const eventTypeColors: Record<string, string> = {
    hackathon: "bg-[#F02D65]",
    networking: "bg-[#1E3765]",
    seminar: "bg-[#53A274]",
    workshop: "bg-[#F02D65]",
    career_fair: "bg-[#53A274]",
  };

  return (
    <div className="min-h-screen bg-white p-4 lg:p-8 pb-24 lg:pb-8">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1E3765]">Discover</h1>
            <p className="text-[#605E57] text-sm mt-0.5">Matched to your interests</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 text-sm px-3.5 py-2 rounded-xl border transition-all ${
              showFilters
                ? "bg-[#F02D65] border-[#F02D65] text-white"
                : "border-[#605E57]/40 text-[#605E57] hover:border-[#F02D65] hover:text-[#F02D65]"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filter
          </button>
        </div>

        {/* Filter pills */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#F02D65]/5 border border-[#605E57]/30 rounded-xl p-4 mb-4"
          >
            <p className="text-xs text-[#605E57] uppercase tracking-wider mb-2">Show me</p>
            <div className="flex gap-2 flex-wrap">
              {(["all", "professor", "alumni"] as const).map(f => (
                <button
                  key={f}
                  onClick={() => dispatch({ type: "SET_DISCOVER_FILTER", payload: f })}
                  className={`text-sm px-3.5 py-1.5 rounded-full border capitalize transition-all ${
                    state.discoverFilter === f
                      ? "bg-[#F02D65] border-[#F02D65] text-white"
                      : "border-[#605E57]/40 text-[#605E57] hover:border-[#F02D65] hover:text-[#F02D65]"
                  }`}
                >
                  {f === "all" ? "Everyone" : f === "professor" ? "Professors" : "Alumni"}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tabs — active uses Magenta, inactive is readable charcoal */}
        <div className="flex gap-1 bg-[#605E57]/10 p-1 rounded-xl w-fit">
          <button
            onClick={() => setTab("people")}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-all ${
              tab === "people"
                ? "bg-[#F02D65] text-white shadow"
                : "text-[#605E57] hover:text-[#1E3765]"
            }`}
          >
            <Users className="w-4 h-4" />
            People
          </button>
          <button
            onClick={() => setTab("events")}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-all ${
              tab === "events"
                ? "bg-[#53A274] text-white shadow"
                : "text-[#605E57] hover:text-[#1E3765]"
            }`}
          >
            <Zap className="w-4 h-4" />
            Events
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* People swipe cards */}
        {tab === "people" && (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Card stack */}
            <div className="w-full lg:w-96 flex-shrink-0">
              <div className="relative" style={{ height: 560 }}>
                {remaining.length === 0 ? (
                  <div className="absolute inset-0 bg-white border border-[#605E57]/30 rounded-3xl flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 bg-[#F02D65]/10 rounded-2xl flex items-center justify-center mb-4">
                      <Heart className="w-8 h-8 text-[#F02D65]" />
                    </div>
                    <h3 className="text-[#1E3765] font-bold text-xl mb-2">You've seen everyone!</h3>
                    <p className="text-[#605E57] text-sm">Check your connections or explore events.</p>
                    <button
                      onClick={() => setCurrentIdx(0)}
                      className="mt-4 bg-[#F02D65] hover:bg-[#F02D65]/80 text-white px-5 py-2 rounded-xl text-sm transition-colors"
                    >
                      Start over
                    </button>
                  </div>
                ) : (
                  remaining.slice(0, 3).map((profile, i) => (
                    <ProfileCard
                      key={profile.id}
                      profile={profile}
                      isTop={i === 0}
                      stackOffset={i}
                      onSwipe={(dir) => handleSwipe(profile.id, dir)}
                    />
                  )).reverse()
                )}
              </div>

              {/* Action buttons — pass (X), view, connect (heart) */}
              {remaining.length > 0 && (
                <div className="flex items-center justify-center gap-5 mt-5">
                  <button
                    onClick={() => handleSwipe(remaining[0].id, "left")}
                    className="w-14 h-14 bg-red-50 border border-red-200 hover:bg-red-100 hover:border-red-300 text-red-400 rounded-full flex items-center justify-center transition-all shadow-sm"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => navigate(`/app/profile/${remaining[0].id}`)}
                    className="w-10 h-10 bg-[#605E57]/10 border border-[#605E57]/30 hover:bg-[#605E57]/20 text-[#605E57] hover:text-[#1E3765] rounded-full flex items-center justify-center transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleSwipe(remaining[0].id, "right")}
                    className="w-14 h-14 bg-[#53A274]/10 border border-[#53A274]/30 hover:bg-[#53A274]/20 hover:border-[#53A274]/50 text-[#53A274] rounded-full flex items-center justify-center transition-all shadow-sm"
                  >
                    <Heart className="w-6 h-6" />
                  </button>
                </div>
              )}

              {/* Counter */}
              {remaining.length > 0 && (
                <p className="text-center text-xs text-[#605E57]/60 mt-3">
                  {profiles.length - currentIdx} profiles remaining
                </p>
              )}
            </div>

            {/* Side panel – profile preview */}
            {remaining.length > 0 && (
              <div className="flex-1 hidden lg:block">
                <div className="bg-white border border-[#605E57]/30 rounded-2xl p-6">
                  <h3 className="text-[#1E3765] font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#F02D65]" />
                    {remaining[0].role === "professor" ? "Research Overview" : "Mentorship Areas"}
                  </h3>

                  {remaining[0].role === "professor" && (
                    <>
                      <div className="space-y-3 mb-5">
                        {(remaining[0] as Professor).researchLinks.slice(0, 3).map((link, i) => (
                          <div key={i} className="flex items-start gap-3 bg-[#F02D65]/5 border border-[#605E57]/20 rounded-xl p-3 hover:border-[#F02D65]/30 transition-colors cursor-pointer group">
                            <div className="w-8 h-8 bg-[#F02D65]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                              <BookOpen className="w-3.5 h-3.5 text-[#F02D65]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[#1E3765] font-medium leading-tight group-hover:text-[#F02D65] transition-colors">{link.title}</p>
                              <p className="text-xs text-[#605E57]/70 mt-1">{link.journal} · {link.year}</p>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-[#605E57]/40 group-hover:text-[#F02D65] flex-shrink-0 transition-colors" />
                          </div>
                        ))}
                      </div>

                      <div>
                        <p className="text-xs text-[#605E57]/70 uppercase tracking-wider mb-2">Office Hours</p>
                        <div className="space-y-2">
                          {(remaining[0] as Professor).officeHours.slice(0, 2).map((oh, i) => (
                            <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-[#605E57]/15 last:border-0">
                              <span className="text-[#605E57]">{oh.day}</span>
                              <span className="text-[#1E3765] font-medium">{oh.startTime} – {oh.endTime}</span>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                oh.type === "virtual"
                                  ? "bg-blue-50 text-blue-500 border border-blue-200"
                                  : "bg-[#605E57]/10 text-[#605E57] border border-[#605E57]/20"
                              }`}>
                                {oh.type === "virtual" ? "Virtual" : oh.type === "office_hours" ? "In Person" : "By Appt"}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {remaining[0].role === "alumni" && (
                    <>
                      <div className="space-y-3 mb-5">
                        {(remaining[0] as Alumni).mentoringAreas.map((area, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-[#1E3765]">
                            <div className="w-1.5 h-1.5 bg-[#53A274] rounded-full flex-shrink-0" />
                            {area}
                          </div>
                        ))}
                      </div>
                      {(remaining[0] as Alumni).opportunities.length > 0 && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                          <p className="text-xs text-amber-600 uppercase tracking-wider mb-2 font-semibold">Opportunities</p>
                          {(remaining[0] as Alumni).opportunities.map(opp => (
                            <div key={opp.id} className="mb-2 last:mb-0">
                              <p className="text-sm font-medium text-[#1E3765]">{opp.title}</p>
                              <p className="text-xs text-[#605E57] mt-0.5 line-clamp-2">{opp.description}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  <button
                    onClick={() => navigate(`/app/profile/${remaining[0].id}`)}
                    className="w-full mt-4 bg-[#F02D65] hover:bg-[#F02D65]/85 text-white py-2.5 rounded-xl text-sm font-medium transition-all"
                  >
                    View full profile →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Events tab */}
        {tab === "events" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchedEvents.map(event => {
              const liked = state.likedEventIds.has(event.id);
              const spotsPercent = ((event.spotsTotal - event.spotsRemaining) / event.spotsTotal) * 100;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="bg-white border border-[#605E57]/30 rounded-2xl overflow-hidden hover:border-[#605E57]/50 hover:shadow-sm transition-all group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute top-3 left-3">
                      {/* type badge — always white text on solid colour */}
                      <span className={`${eventTypeColors[event.type]} text-white text-xs font-semibold px-2.5 py-1 rounded-full capitalize`}>
                        {event.type.replace("_", " ")}
                      </span>
                    </div>
                    {event.matchScore && event.matchScore >= 85 && (
                      <div className="absolute top-3 right-3">
                        <MatchBadge score={event.matchScore} />
                      </div>
                    )}
                    {/* title sits on dark gradient so white is fine */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-sm leading-tight">{event.title}</h3>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-3 text-xs text-[#605E57] mb-3">
                      <span>{new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                      <span>·</span>
                      <span>{event.time}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {event.isVirtual ? "Virtual" : event.location.split(",")[1]?.trim() || event.location}
                      </span>
                    </div>

                    <p className="text-[#605E57] text-xs leading-relaxed mb-3 line-clamp-2">{event.description}</p>

                    {/* Spots bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-[#605E57]/70 mb-1">
                        <span>{event.spotsRemaining} spots left</span>
                        <span>{event.spotsTotal} total</span>
                      </div>
                      <div className="h-1.5 bg-[#605E57]/15 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${spotsPercent > 80 ? "bg-red-400" : spotsPercent > 50 ? "bg-amber-400" : "bg-[#53A274]"}`}
                          style={{ width: `${spotsPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {event.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-[#1E3765]/8 text-[#1E3765] border border-[#1E3765]/15 px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>

                    <button
                      onClick={() => dispatch({ type: liked ? "UNLIKE_EVENT" : "LIKE_EVENT", payload: event.id })}
                      className={`w-full py-2 rounded-xl text-sm font-medium transition-all ${
                        liked
                          ? "bg-[#53A274]/15 border border-[#53A274]/40 text-[#53A274] hover:bg-[#53A274]/25"
                          : "bg-[#F02D65] hover:bg-[#F02D65]/85 text-white"
                      }`}
                    >
                      {liked ? "✓ Interested" : "Register Interest"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Unicorn match animation */}
      {showUnicorn && (
        <UnicornMatch
          show={showUnicorn}
          onComplete={() => setShowUnicorn(false)}
        />
      )}
    </div>
  );
}