import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Sparkles, BookOpen, Users, Calendar, ArrowRight, GraduationCap, Briefcase, FlaskConical } from "lucide-react";
import { useApp } from "../context/AppContext";
import unicornLogo from "../../imports/TORONTO_(1).svg";

export default function Landing() {
  const [mode, setMode] = useState<"home" | "login" | "signup">("home");
  const [role, setRole] = useState<"student" | "professor" | "alumni">("student");
  const navigate = useNavigate();
  const { dispatch } = useApp();

  function handleContinue() {
    dispatch({ type: "COMPLETE_ONBOARDING" });
    navigate("/app/onboarding");
  }

  function handleLogin() {
    dispatch({ type: "COMPLETE_ONBOARDING" });
    navigate("/app/discover");
  }

  const features = [
    { icon: <Sparkles className="w-5 h-5" />, title: "Smart Matching", desc: "AI-powered keyword matching connects you with professors, alumni, and peers who share your research interests." },
    { icon: <Users className="w-5 h-5" />, title: "Swipe to Connect", desc: "Browse profiles like a feed. Like professors, alumni mentors, and peers — they get notified to connect back." },
    { icon: <Calendar className="w-5 h-5" />, title: "Book Meetings", desc: "See real-time availability and request one-on-one meetings, office hours, or virtual sessions." },
    { icon: <BookOpen className="w-5 h-5" />, title: "Discover Events", desc: "Find hackathons, seminars, and networking events that match your exact research interests." },
  ];

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      {/* Gradient background blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#f02d65]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#53A274]/10 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-[#1e3765]/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10">
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <img src={unicornLogo} alt="Unicorn" className="w-10 h-10" />
            <span className="text-xl font-semibold tracking-tight">unicorn toronto</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMode("login")}
              className="text-sm text-[#605e57] hover:text-black px-4 py-2 transition-colors"
            >
              Log in
            </button>
            <button
              onClick={() => setMode("signup")}
              className="text-sm bg-[#1e3765] hover:bg-[#2a4a8a] text-white px-4 py-2 rounded-lg transition-colors"
            >
              Get started
            </button>
          </div>
        </nav>

        {mode === "home" && (
          <>
            {/* Hero */}
            <section className="max-w-5xl mx-auto px-6 pt-16 pb-20 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-[#f02d65]/10 border border-[#f02d65]/20 text-[#f02d65] text-sm px-4 py-1.5 rounded-full mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  Find your one in a million opportunity
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 bg-gradient-to-br from-black via-[#1e3765] to-[#605e57] bg-clip-text text-transparent">
                  Match with mentors,<br />researchers & opportunities
                </h1>
                <p className="text-lg text-[#605e57] max-w-2xl mx-auto mb-10 leading-relaxed">
                  Unicorn Toronto connects students with professors, alumni mentors, and academic events — all filtered by your research interests and career goals.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={handleContinue}
                    className="group flex items-center gap-2 bg-[#1e3765] hover:bg-[#2a4a8a] text-white px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-[#1e3765]/25"
                  >
                    Create your profile
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    onClick={handleLogin}
                    className="text-[#605e57] hover:text-black px-8 py-3.5 rounded-xl border border-gray-300 hover:border-[#1e3765] transition-colors"
                  >
                    Explore as guest
                  </button>
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-3 gap-6 mt-16 max-w-lg mx-auto"
              >
                {[
                  { value: "2,400+", label: "Professors" },
                  { value: "18K+", label: "Alumni mentors" },
                  { value: "94%", label: "Match accuracy" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-[#f02d65] to-[#53A274] bg-clip-text text-transparent">{stat.value}</div>
                    <div className="text-xs text-[#605e57] mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </section>

            {/* Features grid */}
            <section className="max-w-5xl mx-auto px-6 pb-20">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}
                    className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#f02d65] transition-colors shadow-sm"
                  >
                    <div className="w-9 h-9 bg-[#f02d65]/10 text-[#f02d65] rounded-lg flex items-center justify-center mb-3">
                      {f.icon}
                    </div>
                    <h3 className="font-semibold mb-1.5 text-sm">{f.title}</h3>
                    <p className="text-xs text-[#605e57] leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Who it's for */}
            <section className="max-w-5xl mx-auto px-6 pb-24">
              <h2 className="text-center text-[#605e57] text-sm mb-8 uppercase tracking-widest">Built for everyone in academia</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { icon: <GraduationCap className="w-5 h-5" />, role: "Students", desc: "Find professors for research, alumni for mentorship, and events that fit your interests. Book meetings directly.", color: "#f02d65" },
                  { icon: <FlaskConical className="w-5 h-5" />, role: "Professors", desc: "Share your research, post office hours, and connect with motivated students who match your work.", color: "#1e3765" },
                  { icon: <Briefcase className="w-5 h-5" />, role: "Alumni", desc: "Give back by mentoring students, posting opportunities, and hosting events. Stay connected to your campus.", color: "#53A274" },
                ].map((item) => (
                  <div key={item.role} style={{ backgroundColor: `${item.color}10`, borderColor: `${item.color}30` }} className="border rounded-xl p-6">
                    <div style={{ backgroundColor: `${item.color}15`, color: item.color }} className="w-9 h-9 rounded-lg flex items-center justify-center mb-3">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold mb-2">{item.role}</h3>
                    <p className="text-sm text-[#605e57] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {(mode === "login" || mode === "signup") && (
          <div className="max-w-md mx-auto px-6 pt-10 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-2">{mode === "login" ? "Welcome back" : "Join Unicorn Toronto"}</h2>
              <p className="text-[#605e57] text-sm mb-6">
                {mode === "login" ? "Log in to your account to continue." : "Find your one in a million opportunity"}
              </p>

              {mode === "signup" && (
                <div className="mb-5">
                  <label className="text-xs text-[#605e57] uppercase tracking-wider block mb-2">I am a...</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["student", "professor", "alumni"] as const).map(r => (
                      <button
                        key={r}
                        onClick={() => setRole(r)}
                        className={`py-2.5 rounded-lg text-sm capitalize border transition-all ${
                          role === r
                            ? "bg-[#1e3765] border-[#1e3765] text-white"
                            : "bg-gray-50 border-gray-300 text-[#605e57] hover:border-[#1e3765]"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-5">
                {mode === "signup" && (
                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                  />
                )}
                <input
                  type="email"
                  placeholder="University email"
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                />
              </div>

              <button
                onClick={mode === "login" ? handleLogin : handleContinue}
                className="w-full bg-[#1e3765] hover:bg-[#2a4a8a] text-white py-3 rounded-xl transition-all font-medium"
              >
                {mode === "login" ? "Log in" : "Create account →"}
              </button>

              <p className="text-center text-sm text-[#605e57] mt-4">
                {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setMode(mode === "login" ? "signup" : "login")}
                  className="text-[#f02d65] hover:text-[#d02555] transition-colors"
                >
                  {mode === "login" ? "Sign up" : "Log in"}
                </button>
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}