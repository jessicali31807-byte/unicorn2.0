import { useState } from "react";
import { Bell, X, CalendarCheck, MessageSquare, AlertCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { notifications } from "../data/mockData";

export function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifList, setNotifList] = useState(notifications);
  
  const unreadCount = notifList.filter(n => !n.read).length;

  function markAsRead(id: string) {
    setNotifList(notifList.map(n => n.id === id ? { ...n, read: true } : n));
  }

  function removeNotification(id: string) {
    setNotifList(notifList.filter(n => n.id !== id));
  }

  function getIcon(type: string) {
    switch (type) {
      case "meeting_confirmed":
        return <CalendarCheck className="w-5 h-5 text-[#53A274]" />;
      case "meeting_cancelled":
        return <AlertCircle className="w-5 h-5 text-[#f02d65]" />;
      case "message":
        return <MessageSquare className="w-5 h-5 text-[#1e3765]" />;
      case "event_added":
        return <CheckCircle className="w-5 h-5 text-[#53A274]" />;
      default:
        return <Bell className="w-5 h-5 text-[#605e57]" />;
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Bell className="w-5 h-5 text-[#605e57]" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#f02d65] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-end p-4 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden mt-16"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div>
                  <h3 className="font-semibold">Notifications</h3>
                  {unreadCount > 0 && (
                    <p className="text-xs text-[#605e57]">{unreadCount} unread</p>
                  )}
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[#605e57] hover:text-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Notifications */}
              <div className="max-h-[600px] overflow-y-auto">
                {notifList.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <Bell className="w-12 h-12 text-gray-300 mb-3" />
                    <p className="text-[#605e57] text-sm">No notifications</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {notifList.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 hover:bg-gray-50 transition-colors ${
                          !notif.read ? "bg-blue-50/30" : ""
                        }`}
                        onClick={() => markAsRead(notif.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">{getIcon(notif.type)}</div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-medium text-sm">{notif.title}</p>
                              {!notif.read && (
                                <span className="w-2 h-2 bg-[#f02d65] rounded-full mt-1"></span>
                              )}
                            </div>
                            <p className="text-sm text-[#605e57] mt-1">
                              {notif.message}
                            </p>
                            <p className="text-xs text-[#605e57] mt-2">
                              {new Date(notif.timestamp).toLocaleString()}
                            </p>
                            
                            {notif.actionable && notif.action && notif.type === "event_added" && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeNotification(notif.id);
                                }}
                                className="mt-3 text-xs text-[#f02d65] hover:text-[#f02d65]/80 font-medium"
                              >
                                Remove from profile
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
