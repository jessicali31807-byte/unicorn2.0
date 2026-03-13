import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, ArrowLeft, Sparkles, GraduationCap, FlaskConical, Briefcase, Star, Shield, CheckCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { ALL_KEYWORDS } from "../data/mockData";
import unicornLogo from "../../imports/TORONTO_(1).svg";

const KEYWORD_CATEGORIES = [
  { label: "AI & Data", items: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Data Science"] },
  { label: "Tech & Engineering", items: ["Software Engineering", "Web Development", "Mobile Dev", "Cybersecurity", "Robotics", "Quantum Computing"] },
  { label: "Science", items: ["Bioinformatics", "Neuroscience", "Climate Science", "Physics", "Chemistry", "Biology", "Space Tech"] },
  { label: "Math & Stats", items: ["Mathematics", "Statistics", "Economics"] },
  { label: "Business & Social", items: ["Entrepreneurship", "Product Management", "UX/UI Design", "Fintech", "Healthcare Tech", "Social Impact"] },
  { label: "Ethics & Future", items: ["Ethics in AI", "Sustainability", "Energy Systems", "Philosophy"] },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<"student" | "professor" | "alumni">("student");
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([
    "Machine Learning", "Neuroscience", "Deep Learning",
  ]);
  const [customKeyword, setCustomKeyword] = useState("");
  const [name, setName] = useState("Alex Kim");
  const [department, setDepartment] = useState("Computer Science");
  const [university, setUniversity] = useState("University of Toronto");
  const [year, setYear] = useState("Junior");
  const [email, setEmail] = useState("");
  const [duoVerified, setDuoVerified] = useState(false);
  
  // Student-specific fields
  const [gradYear, setGradYear] = useState("2026");
  const [program, setProgram] = useState("Bachelor of Science");
  const [classCodes, setClassCodes] = useState<string[]>(["CS101", "CS201"]);
  const [experience, setExperience] = useState("");
  const [events, setEvents] = useState("");
  const [clubs, setClubs] = useState("");
  const [isMentor, setIsMentor] = useState(false);
  
  // Professor-specific fields
  const [academicHistory, setAcademicHistory] = useState("");
  const [researchHistory, setResearchHistory] = useState("");
  const [currentResearch, setCurrentResearch] = useState("");
  const [lookingForResearchers, setLookingForResearchers] = useState(false);
  
  // Alumni-specific fields
  const [currentProfession, setCurrentProfession] = useState("");
  const [currentWorkplace, setCurrentWorkplace] = useState("");

  const navigate = useNavigate();
  const { dispatch } = useApp();

  const totalSteps = role === "student" ? 5 : role === "professor" ? 5 : 5;

  function toggleKeyword(kw: string) {
    setSelectedKeywords(prev =>
      prev.includes(kw) ? prev.filter(k => k !== kw) : [...prev, kw]
    );
  }

  function addCustomKeyword() {
    if (customKeyword.trim() && !selectedKeywords.includes(customKeyword.trim())) {
      setSelectedKeywords(prev => [...prev, customKeyword.trim()]);
      setCustomKeyword("");
    }
  }

  function handleFinish() {
    dispatch({ type: "SET_KEYWORDS", payload: selectedKeywords });
    dispatch({ type: "COMPLETE_ONBOARDING" });
    navigate("/app/discover");
  }

  const steps = [
    {
      title: "What's your role?",
      subtitle: "Find your one in a million opportunity",
    },
    {
      title: "Verify your UofT account",
      subtitle: role === "alumni" 
        ? "Enter your alumni email and authenticate with Duo Mobile." 
        : "Enter your UofT email and authenticate with Duo Mobile.",
    },
    {
      title: "What are your interests?",
      subtitle: "Select keywords that describe your research areas and passions. Choose at least 3.",
    },
    {
      title: role === "student" ? "Your academic details" : role === "professor" ? "Your research background" : "Your professional background",
      subtitle: role === "student" ? "Tell us about your academic journey." : role === "professor" ? "Share your research expertise." : "Share your career path.",
    },
    {
      title: role === "student" ? "Experience & interests" : role === "professor" ? "Research opportunities" : "Availability & mentoring",
      subtitle: role === "student" ? "Help us match you with the right opportunities." : role === "professor" ? "Let students know how they can work with you." : "Set your availability for 1-on-1 talks.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center px-4 py-10">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#f02d65]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-[#53A274]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <img src={unicornLogo} alt="Unicorn" className="w-10 h-10" />
          <span className="text-xl font-semibold">unicorn toronto</span>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= step ? "bg-gradient-to-r from-[#f02d65] to-[#53A274]" : "bg-gray-200"}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg"
          >
            <p className="text-xs text-[#f02d65] uppercase tracking-widest mb-2">Step {step + 1} of {totalSteps}</p>
            <h2 className="text-2xl font-bold mb-1">{steps[step].title}</h2>
            <p className="text-[#605e57] text-sm mb-7">{steps[step].subtitle}</p>

            {/* Step 0: Role selection */}
            {step === 0 && (
              <div className="grid grid-cols-3 gap-4">
                {([
                  { val: "student", icon: <GraduationCap className="w-6 h-6" />, label: "Student", desc: "Find research, mentors & events" },
                  { val: "professor", icon: <FlaskConical className="w-6 h-6" />, label: "Professor", desc: "Share research & connect with students" },
                  { val: "alumni", icon: <Briefcase className="w-6 h-6" />, label: "Alumni", desc: "Mentor students & post opportunities" },
                ] as const).map(r => (
                  <button
                    key={r.val}
                    onClick={() => setRole(r.val)}
                    className={`flex flex-col items-center text-center p-5 rounded-xl border-2 transition-all ${
                      role === r.val
                        ? "border-[#1e3765] bg-[#1e3765]/5"
                        : "border-gray-200 hover:border-[#1e3765] bg-gray-50"
                    }`}
                  >
                    <div className={`mb-3 ${role === r.val ? "text-[#1e3765]" : "text-[#605e57]"}`}>
                      {r.icon}
                    </div>
                    <div className="font-semibold text-sm mb-1">{r.label}</div>
                    <div className="text-xs text-[#605e57]">{r.desc}</div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 1: Authentication */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label className="text-xs text-[#605e57] block mb-1.5">
                    {role === "alumni" ? "Alumni Email Address" : "UofT Email Address"}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder={
                      role === "alumni" 
                        ? "your.name@alumni.utoronto.ca" 
                        : "your.utorid@mail.utoronto.ca"
                    }
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                  />
                  <p className="text-xs text-[#605e57] mt-1">
                    {role === "alumni" 
                      ? "Must be @alumni.utoronto.ca or @alum.utoronto.ca" 
                      : "Must be a valid @mail.utoronto.ca email address"}
                  </p>
                </div>
                
                <div className="bg-[#1e3765]/5 border border-[#1e3765]/20 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="w-5 h-5 text-[#1e3765]" />
                    <p className="font-medium text-sm">Duo Mobile Authentication</p>
                  </div>
                  {!duoVerified ? (
                    <button
                      onClick={() => setDuoVerified(true)}
                      className="w-full bg-[#1e3765] hover:bg-[#2a4a8a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      Verify with Duo Mobile
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 text-[#53A274]">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Verified successfully</span>
                    </div>
                  )}
                  <p className="text-xs text-[#605e57] mt-2">
                    You'll receive a push notification on your Duo Mobile app to authenticate your identity.
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Keywords */}
            {step === 2 && (
              <div className="space-y-5 max-h-[380px] overflow-y-auto pr-1">
                {KEYWORD_CATEGORIES.map(cat => (
                  <div key={cat.label}>
                    <p className="text-xs text-[#605e57] uppercase tracking-wider mb-2">{cat.label}</p>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map(kw => {
                        const selected = selectedKeywords.includes(kw);
                        return (
                          <button
                            key={kw}
                            onClick={() => toggleKeyword(kw)}
                            className={`flex items-center gap-1.5 text-sm px-3.5 py-1.5 rounded-full border transition-all ${
                              selected
                                ? "bg-[#1e3765] border-[#1e3765] text-white"
                                : "bg-gray-50 border-gray-300 text-[#605e57] hover:border-[#1e3765]"
                            }`}
                          >
                            {selected && <Check className="w-3 h-3" />}
                            {kw}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                
                {/* Other option */}
                <div>
                  <p className="text-xs text-[#605e57] uppercase tracking-wider mb-2">Other</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customKeyword}
                      onChange={e => setCustomKeyword(e.target.value)}
                      onKeyPress={e => e.key === 'Enter' && addCustomKeyword()}
                      placeholder="Add a custom interest..."
                      className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                    />
                    <button
                      onClick={addCustomKeyword}
                      disabled={!customKeyword.trim()}
                      className="bg-[#1e3765] hover:bg-[#2a4a8a] disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-lg text-sm transition-all"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="pt-2 text-sm text-[#605e57]">
                  <span className="text-[#f02d65] font-medium">{selectedKeywords.length}</span> keywords selected
                </div>
              </div>
            )}

            {/* Step 3: Academic/Research/Professional details */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-[#605e57] block mb-1.5">Full name</label>
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#605e57] block mb-1.5">University / Institution</label>
                    <input
                      value={university}
                      onChange={e => setUniversity(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                    />
                  </div>
                </div>
                
                {role === "student" && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-[#605e57] block mb-1.5">Graduation Year</label>
                        <input
                          type="number"
                          value={gradYear}
                          onChange={e => setGradYear(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#605e57] block mb-1.5">Program</label>
                        <input
                          value={program}
                          onChange={e => setProgram(e.target.value)}
                          placeholder="e.g., Bachelor of Science"
                          className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Department / Major</label>
                      <input
                        value={department}
                        onChange={e => setDepartment(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Class Codes (comma separated)</label>
                      <input
                        value={classCodes.join(", ")}
                        onChange={e => setClassCodes(e.target.value.split(",").map(c => c.trim()))}
                        placeholder="e.g., CS101, CS201, MATH150"
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                      />
                    </div>
                  </>
                )}
                
                {role === "professor" && (
                  <>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Department</label>
                      <input
                        value={department}
                        onChange={e => setDepartment(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Academic History</label>
                      <textarea
                        value={academicHistory}
                        onChange={e => setAcademicHistory(e.target.value)}
                        rows={2}
                        placeholder="Your degrees, institutions, and academic achievements..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Research History</label>
                      <textarea
                        value={researchHistory}
                        onChange={e => setResearchHistory(e.target.value)}
                        rows={2}
                        placeholder="Your past research projects and publications..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                  </>
                )}
                
                {role === "alumni" && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-[#605e57] block mb-1.5">Graduation Year</label>
                        <input
                          type="number"
                          value={gradYear}
                          onChange={e => setGradYear(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#605e57] block mb-1.5">Program</label>
                        <input
                          value={program}
                          onChange={e => setProgram(e.target.value)}
                          placeholder="e.g., Bachelor of Science"
                          className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Current Profession / Position</label>
                      <input
                        value={currentProfession}
                        onChange={e => setCurrentProfession(e.target.value)}
                        placeholder="e.g., Software Engineer, Data Scientist"
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Current Place of Work</label>
                      <input
                        value={currentWorkplace}
                        onChange={e => setCurrentWorkplace(e.target.value)}
                        placeholder="e.g., Google, Microsoft, Startup Inc."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 4: Experience/Research Opportunities/Availability */}
            {step === 4 && (
              <div className="space-y-4">
                {role === "student" && (
                  <>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Relevant Experience (optional)</label>
                      <textarea
                        value={experience}
                        onChange={e => setExperience(e.target.value)}
                        rows={2}
                        placeholder="Internships, research positions, projects..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Events Attended (optional)</label>
                      <textarea
                        value={events}
                        onChange={e => setEvents(e.target.value)}
                        rows={2}
                        placeholder="Hackathons, conferences, workshops..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Clubs / Organizations (optional)</label>
                      <textarea
                        value={clubs}
                        onChange={e => setClubs(e.target.value)}
                        rows={2}
                        placeholder="Student clubs, research groups..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                    
                    {parseInt(gradYear) - new Date().getFullYear() <= 3 && (
                      <div className="bg-[#f02d65]/5 border border-[#f02d65]/20 rounded-xl p-4">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            id="mentor"
                            checked={isMentor}
                            onChange={e => setIsMentor(e.target.checked)}
                            className="w-4 h-4 text-[#1e3765] border-gray-300 rounded focus:ring-[#1e3765]"
                          />
                          <label htmlFor="mentor" className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                            <Star className="w-4 h-4 text-[#f02d65]" />
                            I'm interested in mentoring other students
                          </label>
                        </div>
                        <p className="text-xs text-[#605e57] mt-2 ml-7">
                          As an upper-year student, you can help guide younger students. Your profile will display a mentor badge.
                        </p>
                      </div>
                    )}
                  </>
                )}
                
                {role === "professor" && (
                  <>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Current Research Project</label>
                      <textarea
                        value={currentResearch}
                        onChange={e => setCurrentResearch(e.target.value)}
                        rows={3}
                        placeholder="Describe your current research projects and areas of focus..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                    
                    <div className="bg-[#53A274]/5 border border-[#53A274]/20 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <input
                          type="checkbox"
                          id="researchers"
                          checked={lookingForResearchers}
                          onChange={e => setLookingForResearchers(e.target.checked)}
                          className="w-4 h-4 text-[#1e3765] border-gray-300 rounded focus:ring-[#1e3765]"
                        />
                        <label htmlFor="researchers" className="text-sm font-medium cursor-pointer">
                          I'm currently looking for student researchers
                        </label>
                      </div>
                      <p className="text-xs text-[#605e57]">
                        Students will see this status on your profile. You can toggle this on/off anytime from your profile settings.
                      </p>
                    </div>
                  </>
                )}
                
                {role === "alumni" && (
                  <>
                    <div>
                      <label className="text-xs text-[#605e57] block mb-1.5">Past Work Experience</label>
                      <textarea
                        rows={3}
                        placeholder="List your previous positions and roles..."
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors resize-none"
                      />
                    </div>
                    
                    <div className="bg-[#53A274]/5 border border-[#53A274]/20 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="available1on1"
                          defaultChecked
                          className="w-4 h-4 text-[#1e3765] border-gray-300 rounded focus:ring-[#1e3765]"
                        />
                        <label htmlFor="available1on1" className="text-sm font-medium cursor-pointer">
                          I'm available for 1-on-1 talks with students
                        </label>
                      </div>
                      <p className="text-xs text-[#605e57] mt-2 ml-7">
                        Students will be able to book meetings with you through the app.
                      </p>
                    </div>
                  </>
                )}
                
                <div className="bg-[#53A274]/10 border border-[#53A274]/30 rounded-xl p-4 text-sm text-[#53A274]">
                  <strong>You're almost there!</strong> Your profile will be matched with {role === "student" ? "professors, alumni, and events" : "students"} whose keywords overlap with yours.
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => step > 0 ? setStep(step - 1) : navigate("/")}
            className="flex items-center gap-1.5 text-[#605e57] hover:text-black text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 0 ? "Back to home" : "Back"}
          </button>

          <button
            onClick={() => step < totalSteps - 1 ? setStep(step + 1) : handleFinish()}
            disabled={
              (step === 1 && (
                role === "alumni" 
                  ? (!email.includes("@alumni.utoronto.ca") && !email.includes("@alum.utoronto.ca")) || !duoVerified
                  : !email.includes("@mail.utoronto.ca") || !duoVerified
              )) ||
              (step === 2 && selectedKeywords.length < 3)
            }
            className="flex items-center gap-2 bg-[#1e3765] hover:bg-[#2a4a8a] disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl transition-all text-sm font-medium"
          >
            {step < totalSteps - 1 ? "Continue" : "Start discovering"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}