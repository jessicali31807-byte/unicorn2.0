import { Outlet, useNavigate, useLocation } from "react-router";
import { Compass, Heart, CalendarDays, Zap, User, Sparkles, Bell, Menu, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import Chatbot from "../components/Chatbot";
import { Notifications } from "../components/Notifications";
import unicornLogo from "../../imports/Image.svg";
import wordLogo from "../../imports/Word.svg";

const NAV_ITEMS = [
  { path: "/app/discover", icon: <Compass className="w-5 h-5" />, label: "Discover" },
  { path: "/app/matches", icon: <Heart className="w-5 h-5" />, label: "Connections" },
  { path: "/app/events", icon: <Zap className="w-5 h-5" />, label: "Events" },
  { path: "/app/calendar", icon: <CalendarDays className="w-5 h-5" />, label: "Schedule" },
  { path: "/app/profile", icon: <User className="w-5 h-5" />, label: "My Profile" },
];

export default function MainLayout() {
  const { state } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const matchCount = state.matchedIds.size;

  return (
    <div className="min-h-screen bg-white text-black flex">
      {/* Sidebar – desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0 py-6 px-4">
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 mb-8">
          <img src={unicornLogo} alt="Unicorn" className="w-8 h-8" />
          <img src={wordLogo} alt="Unicorn Toronto" className="h-6" />
        </div>

        {/* Nav links */}
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map(item => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                  active
                    ? "bg-[#1e3765]/10 text-[#1e3765] border border-[#1e3765]/20"
                    : "text-[#605e57] hover:text-black hover:bg-gray-50"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.path === "/app/matches" && matchCount > 0 && (
                  <span className="ml-auto bg-[#f02d65] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {matchCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Notifications */}
        <div className="pt-4 border-t border-gray-200">
          <Notifications />
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src={unicornLogo} alt="Unicorn" className="w-7 h-7" />
          <img src={wordLogo} alt="Unicorn Toronto" className="h-5" />
        </div>
        <div className="flex items-center gap-2">
          <Notifications />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-14 left-0 right-0 z-40 bg-white border-b border-gray-200 px-4 py-3 space-y-1">
          {NAV_ITEMS.map(item => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                  active ? "bg-[#1e3765]/10 text-[#1e3765]" : "text-[#605e57] hover:text-black"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto min-h-screen lg:pt-0 pt-14">
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t border-gray-200 flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(item => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-all relative ${
                active ? "text-[#f02d65]" : "text-[#605e57] hover:text-black"
              }`}
            >
              {item.icon}
              <span className="text-[10px]">{item.label}</span>
              {item.label === "Connections" && matchCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#f02d65] text-white text-[8px] rounded-full flex items-center justify-center">
                  {matchCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}