import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft, BookOpen, ExternalLink, Star, Building2,
  Mail, Globe, Heart, CalendarPlus, Clock, Video,
  Briefcase, GraduationCap, Users, Award, FlaskConical, Linkedin,
  ChevronRight, CheckCircle, X as XIcon
} from "lucide-react";
import { professors, alumni, Professor, Alumni, students, Student } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { ChatButton } from "../components/Chat";

type Profile = Professor | Alumni | Student;

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<"overview" | "research" | "schedule">("overview");

  const allProfiles: Profile[] = [...professors, ...alumni, ...students];
  const profile = allProfiles.find(p => p.id === id);

  if (!profile) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#605E57] mb-4">Profile not found.</p>
          <button onClick={() => navigate("/app/discover")} className="text-[#F02D65] hover:text-[#F02D65]/80">
            Back to Discover
          </button>
        </div>
      </div>
    );
  }

  const isMatched = state.matchedIds.has(profile.id);
  const isProfessor = profile.role === "professor";
  const prof = profile as Professor;
  const alum = profile as Alumni;
  const student = profile as Student;

  const matchScore = profile.matchScore || 80;
  const matchColor = matchScore >= 90 ? "from-[#53A274] to-[#53A274]" : matchScore >= 75 ? "from-[#F02D65]/80 to-[#F02D65]/80" : "from-amber-500 to-orange-500";

  function handleConnect() {
    dispatch({ type: "LIKE_PROFILE", payload: profile.id });
  }

  return (
    <div className="min-h-screen bg-white pb-24 lg:pb-8">
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-sm border-b border-[#605E57]/40 px-4 lg:px-8 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#605E57] hover:text-[#1E3765] text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex-1" />
        {!isMatched ? (
          <button
            onClick={handleConnect}
            className="flex items-center gap-2 bg-[#F02D65] hover:opacity-80 text-[#1E3765] px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
          >
            <Heart className="w-3.5 h-3.5" />
            Connect
          </button>
        ) : (
          <button
            onClick={() => navigate(`/app/calendar?book=${profile.id}`)}
            className="flex items-center gap-2 bg-[#53A274]/10 border border-[#53A274]/30 hover:bg-[#53A274]/20 text-[#53A274] px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            Book Meeting
          </button>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-4 lg:px-8 pt-6">
        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-[#605E57]/40 rounded-2xl overflow-hidden mb-6"
        >
          <div className="h-36 bg-gradient-to-br from-[#1E3765]/60 via-[#F02D65]/20 to-slate-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "radial-gradient(circle at 20% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%)"
            }} />
          </div>

          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-14 mb-4">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-xl"
              />
              <div className="flex items-center gap-2 mb-2">
                <div className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${matchColor} text-[#1E3765] text-sm font-semibold px-3 py-1.5 rounded-full shadow-lg`}>
                  <Star className="w-3.5 h-3.5" />
                  {matchScore}% match
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#1E3765] mb-1">{profile.name}</h1>
                <p className="text-[#1E3765]/70 text-sm mb-1">
                  {isProfessor ? `${prof.title} · ${prof.department}` : `${alum.jobTitle} @ ${alum.company}`}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[#605E57] text-sm">
                  <Building2 className="w-3.5 h-3.5" />
                  {profile.university}
                  <span className="text-[#605E57]/50">·</span>
                  {isProfessor ? (
                    <span className="text-xs bg-[#F02D65]/10 text-[#F02D65]/80 border border-[#F02D65]/20 px-2 py-0.5 rounded-full">Professor</span>
                  ) : (
                    <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full">Alumni · {alum.graduationYear}</span>
                  )}
                  
                  {/* Research availability badge for professors */}
                  {isProfessor && prof.lookingForResearchers && (
                    <span className="flex items-center gap-1 text-xs bg-[#53A274]/10 text-[#53A274] border border-[#53A274]/20 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      Looking for Researchers
                    </span>
                  )}
                  
                  {/* TA badge for professors */}
                  {isProfessor && prof.isTA && (
                    <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      TA
                    </span>
                  )}
                  
                  {/* 1-on-1 availability for alumni */}
                  {!isProfessor && profile.role === "alumni" && alum.available1on1 && (
                    <span className="flex items-center gap-1 text-xs bg-[#53A274]/10 text-[#53A274] border border-[#53A274]/20 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      Available for 1-on-1
                    </span>
                  )}
                  
                  {/* Mentor badge for students */}
                  {profile.role === "student" && student.isMentor && (
                    <span className="flex items-center gap-1 text-xs bg-[#f02d65]/10 text-[#f02d65] border border-[#f02d65]/20 px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 fill-current" />
                      Mentor
                    </span>
                  )}
                </div>
              </div>

              {isProfessor && (
                <div className="flex gap-5">
                  <div className="text-center">
                    <div className="text-xl font-bold text-[#1E3765]">{prof.publications}</div>
                    <div className="text-xs text-[#605E57]/70">Publications</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-[#1E3765]">{prof.hIndex}</div>
                    <div className="text-xs text-[#605E57]/70">h-index</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-[#1E3765]">{prof.officeHours.length}</div>
                    <div className="text-xs text-[#605E57]/70">Hours/wk</div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-4">
              {profile.tags.map(tag => (
                <span key={tag} className="text-xs bg-[#F02D65]/10 text-[#F02D65]/80 border border-[#F02D65]/20 px-2.5 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-5 pt-5 border-t border-[#605E57]/40">
              {isMatched ? (
                <button
                  onClick={() => navigate(`/app/calendar?book=${profile.id}`)}
                  className="flex items-center gap-2 bg-[#F02D65] hover:bg-[#F02D65]/80 text-[#1E3765] px-4 py-2 rounded-xl text-sm font-medium transition-all"
                >
                  <CalendarPlus className="w-4 h-4" />
                  Book a Meeting
                </button>
              ) : (
                <button
                  onClick={handleConnect}
                  className="flex items-center gap-2 bg-[#F02D65] hover:opacity-80 text-[#1E3765] px-4 py-2 rounded-xl text-sm font-medium transition-all"
                >
                  <Heart className="w-4 h-4" />
                  Connect
                </button>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 border border-[#605E57]/50 hover:border-[#605E57]/60 text-[#1E3765]/70 hover:text-[#1E3765] px-4 py-2 rounded-xl text-sm transition-all"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
              {isProfessor && prof.website && (
                <a
                  href={prof.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-[#605E57]/50 hover:border-[#605E57]/60 text-[#1E3765]/70 hover:text-[#1E3765] px-4 py-2 rounded-xl text-sm transition-all"
                >
                  <Globe className="w-4 h-4" />
                  Website
                </a>
              )}
              {!isProfessor && alum.linkedin && (
                <a
                  href={alum.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-[#605E57]/50 hover:border-blue-500/50 text-[#1E3765]/70 hover:text-blue-300 px-4 py-2 rounded-xl text-sm transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white p-1 rounded-xl w-fit mb-6">
          {(["overview", "research", "schedule"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm px-4 py-2 rounded-lg transition-all ${
                activeTab === tab ? "bg-[#F02D65] text-[#1E3765] shadow" : "text-[#605E57] hover:text-[#1E3765]"
              }`}
            >
              {tab === "research" ? (isProfessor ? "Research" : "Opportunities") : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#F02D65]" />
                About
              </h3>
              <p className="text-[#1E3765]/70 text-sm leading-relaxed">{profile.bio}</p>
            </div>

            {isProfessor && (
              <>
                <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-[#1E3765] mb-3 flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-[#F02D65]" />
                    Research Topics
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {prof.researchTopics.map(topic => (
                      <span key={topic} className="text-sm bg-[#F02D65]/10 text-[#F02D65]/80 border border-[#F02D65]/20 px-3 py-1 rounded-full">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: <BookOpen className="w-4 h-4" />, value: prof.publications, label: "Publications" },
                    { icon: <Award className="w-4 h-4" />, value: prof.hIndex, label: "h-index" },
                    { icon: <Mail className="w-4 h-4" />, value: prof.email.split("@")[1], label: "Institution" },
                  ].map(stat => (
                    <div key={stat.label} className="bg-white border border-[#605E57]/40 rounded-xl p-4 text-center">
                      <div className="text-[#F02D65] flex justify-center mb-2">{stat.icon}</div>
                      <div className="text-lg font-bold text-[#1E3765]">{stat.value}</div>
                      <div className="text-xs text-[#605E57]/70">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {!isProfessor && (
              <>
                <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-[#1E3765] mb-3 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-amber-400" />
                    Career
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-amber-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-4 h-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1E3765]">{alum.jobTitle}</p>
                        <p className="text-xs text-[#605E57]">{alum.company}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-[#F02D65]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-4 h-4 text-[#F02D65]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1E3765]">{alum.degree}</p>
                        <p className="text-xs text-[#605E57]">{alum.university} · Class of {alum.graduationYear}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-[#1E3765] mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#53A274]" />
                    Mentoring Areas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {alum.mentoringAreas.map(area => (
                      <span key={area} className="text-sm bg-[#53A274]/10 text-[#53A274] border border-[#53A274]/20 px-3 py-1 rounded-full">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}

        {/* Research / Opportunities */}
        {activeTab === "research" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {isProfessor ? (
              <>
                <p className="text-xs text-[#605E57]/70 uppercase tracking-wider">Recent Publications</p>
                {prof.researchLinks.map((link, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white border border-[#605E57]/40 hover:border-[#F02D65]/30 rounded-2xl p-5 cursor-pointer group transition-all"
                    onClick={() => window.open(link.url, "_blank")}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 bg-[#F02D65]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-4 h-4 text-[#F02D65]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[#1E3765] font-medium text-sm leading-snug group-hover:text-[#F02D65]/80 transition-colors mb-1">{link.title}</p>
                          <div className="flex items-center gap-2 text-xs text-[#605E57]/70">
                            {link.journal && <span className="bg-[#605E57]/10 text-[#1E3765]/70 px-2 py-0.5 rounded">{link.journal}</span>}
                            <span>{link.year}</span>
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#605E57]/50 group-hover:text-[#F02D65] flex-shrink-0 mt-1 transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </>
            ) : (
              <>
                <p className="text-xs text-[#605E57]/70 uppercase tracking-wider">Open Opportunities</p>
                {alum.opportunities.map((opp, i) => {
                  const typeColors: Record<string, { bg: string; text: string; border: string }> = {
                    internship: { bg: "bg-blue-500/10", text: "text-blue-300", border: "border-blue-500/20" },
                    mentorship: { bg: "bg-[#53A274]/10", text: "text-[#53A274]", border: "border-[#53A274]/20" },
                    research: { bg: "bg-[#F02D65]/10", text: "text-[#F02D65]/80", border: "border-[#F02D65]/20" },
                    job: { bg: "bg-amber-500/10", text: "text-amber-300", border: "border-amber-500/20" },
                    project: { bg: "bg-pink-500/10", text: "text-pink-300", border: "border-pink-500/20" },
                  };
                  const colors = typeColors[opp.type] || typeColors.project;
                  return (
                    <motion.div
                      key={opp.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className={`${colors.bg} border ${colors.border} rounded-2xl p-5`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h4 className="text-[#1E3765] font-semibold text-sm">{opp.title}</h4>
                        <span className={`text-xs ${colors.text} ${colors.bg} ${colors.border} border px-2 py-0.5 rounded-full capitalize flex-shrink-0`}>
                          {opp.type}
                        </span>
                      </div>
                      <p className="text-[#1E3765]/70 text-sm leading-relaxed mb-3">{opp.description}</p>
                      {opp.deadline && (
                        <p className="text-xs text-amber-400 flex items-center gap-1 mb-3">
                          <Clock className="w-3 h-3" />
                          Deadline: {new Date(opp.deadline).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                        </p>
                      )}
                      {isMatched && (
                        <button
                          onClick={() => navigate(`/app/calendar?book=${profile.id}`)}
                          className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-[#1E3765]/70 hover:text-[#1E3765] rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                          Discuss this opportunity
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </>
            )}
          </motion.div>
        )}

        {/* Schedule */}
        {activeTab === "schedule" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F02D65]" />
                {isProfessor ? "Office Hours & Availability" : "Available Meeting Times"}
              </h3>
              <div className="space-y-3">
                {profile.officeHours.map((oh, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center justify-between p-4 bg-[#605E57]/10 hover:bg-[#605E57]/10 rounded-xl transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${oh.type === "virtual" ? "bg-blue-500/10" : "bg-[#F02D65]/10"}`}>
                        {oh.type === "virtual" ? <Video className="w-4 h-4 text-blue-400" /> : <Building2 className="w-4 h-4 text-[#F02D65]" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1E3765]">{oh.day}</p>
                        <p className="text-xs text-[#605E57]">{oh.startTime} – {oh.endTime}</p>
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full ${
                        oh.type === "virtual" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        : oh.type === "office_hours" ? "bg-[#F02D65]/10 text-[#F02D65] border border-[#F02D65]/20"
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {oh.type === "virtual" ? "Virtual" : oh.type === "office_hours" ? "In Person" : "By Appt"}
                      </span>
                      {oh.location && <p className="text-xs text-[#605E57]/70">{oh.location}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>

              {isMatched ? (
                <button
                  onClick={() => navigate(`/app/calendar?book=${profile.id}`)}
                  className="w-full mt-5 py-3 bg-[#F02D65] hover:opacity-80 text-[#1E3765] rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
                >
                  <CalendarPlus className="w-4 h-4" />
                  Request a Meeting
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="mt-5 p-4 bg-[#F02D65]/5 border border-[#F02D65]/20 rounded-xl text-center">
                  <p className="text-sm text-[#605E57] mb-3">Connect first to request a meeting</p>
                  <button
                    onClick={handleConnect}
                    className="bg-[#F02D65] hover:opacity-80 text-[#1E3765] px-5 py-2 rounded-xl text-sm font-medium transition-all"
                  >
                    Connect with {profile.name.split(" ")[0]}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white border border-[#605E57]/40 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#1E3765] mb-3">Contact Info</h3>
              <div className="space-y-2">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 p-3 bg-[#605E57]/10 hover:bg-[#605E57]/10 rounded-xl transition-all group">
                  <Mail className="w-4 h-4 text-[#605E57] group-hover:text-[#F02D65] transition-colors" />
                  <span className="text-sm text-[#1E3765]/70 group-hover:text-[#1E3765] transition-colors">{profile.email}</span>
                </a>
                {isProfessor && prof.website && (
                  <a href={prof.website} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-[#605E57]/10 hover:bg-[#605E57]/10 rounded-xl transition-all group">
                    <Globe className="w-4 h-4 text-[#605E57] group-hover:text-[#F02D65] transition-colors" />
                    <span className="text-sm text-[#1E3765]/70 group-hover:text-[#1E3765] transition-colors truncate">{prof.website}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#605E57]/50 group-hover:text-[#F02D65] ml-auto flex-shrink-0 transition-colors" />
                  </a>
                )}
                {!isProfessor && alum.linkedin && (
                  <a href={alum.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-[#605E57]/10 hover:bg-[#605E57]/10 rounded-xl transition-all group">
                    <Linkedin className="w-4 h-4 text-[#605E57] group-hover:text-blue-400 transition-colors" />
                    <span className="text-sm text-[#1E3765]/70 group-hover:text-[#1E3765] transition-colors">LinkedIn Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#605E57]/50 group-hover:text-blue-400 ml-auto flex-shrink-0 transition-colors" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}