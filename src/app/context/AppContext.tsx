import React, { createContext, useContext, useReducer, ReactNode } from "react";
import {
  Professor, Alumni, AcademicEvent, MeetingRequest,
  professors, alumni, events, mockMeetingRequests, currentUser, ALL_KEYWORDS
} from "../data/mockData";

type Profile = Professor | Alumni;

interface AppState {
  currentUser: typeof currentUser;
  selectedKeywords: string[];
  likedIds: Set<string>;
  passedIds: Set<string>;
  matchedIds: Set<string>;
  likedEventIds: Set<string>;
  meetingRequests: MeetingRequest[];
  activeView: "discover" | "matches" | "events" | "calendar" | "profile";
  onboardingComplete: boolean;
  discoverFilter: "all" | "professor" | "alumni" | "events";
}

type Action =
  | { type: "SET_KEYWORDS"; payload: string[] }
  | { type: "LIKE_PROFILE"; payload: string }
  | { type: "PASS_PROFILE"; payload: string }
  | { type: "LIKE_EVENT"; payload: string }
  | { type: "UNLIKE_EVENT"; payload: string }
  | { type: "SET_VIEW"; payload: AppState["activeView"] }
  | { type: "COMPLETE_ONBOARDING" }
  | { type: "ADD_MEETING_REQUEST"; payload: MeetingRequest }
  | { type: "SET_DISCOVER_FILTER"; payload: AppState["discoverFilter"] }
  | { type: "UPDATE_PROFILE"; payload: Partial<typeof currentUser> };

const initialState: AppState = {
  currentUser,
  selectedKeywords: ["Machine Learning", "Neuroscience", "Deep Learning", "Bioinformatics", "Ethics in AI", "Software Engineering"],
  likedIds: new Set(["prof-2"]),
  passedIds: new Set(),
  matchedIds: new Set(["prof-2", "alum-2"]),
  likedEventIds: new Set(["event-1", "event-3"]),
  meetingRequests: mockMeetingRequests,
  activeView: "discover",
  onboardingComplete: false,
  discoverFilter: "all",
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_KEYWORDS":
      return { ...state, selectedKeywords: action.payload };
    case "LIKE_PROFILE": {
      const newLiked = new Set(state.likedIds);
      newLiked.add(action.payload);
      const newMatched = new Set(state.matchedIds);
      newMatched.add(action.payload);
      return { ...state, likedIds: newLiked, matchedIds: newMatched };
    }
    case "PASS_PROFILE": {
      const newPassed = new Set(state.passedIds);
      newPassed.add(action.payload);
      return { ...state, passedIds: newPassed };
    }
    case "LIKE_EVENT": {
      const newLikedEvents = new Set(state.likedEventIds);
      newLikedEvents.add(action.payload);
      return { ...state, likedEventIds: newLikedEvents };
    }
    case "UNLIKE_EVENT": {
      const newLikedEvents = new Set(state.likedEventIds);
      newLikedEvents.delete(action.payload);
      return { ...state, likedEventIds: newLikedEvents };
    }
    case "SET_VIEW":
      return { ...state, activeView: action.payload };
    case "COMPLETE_ONBOARDING":
      return { ...state, onboardingComplete: true };
    case "ADD_MEETING_REQUEST":
      return { ...state, meetingRequests: [action.payload, ...state.meetingRequests] };
    case "SET_DISCOVER_FILTER":
      return { ...state, discoverFilter: action.payload };
    case "UPDATE_PROFILE":
      return { ...state, currentUser: { ...state.currentUser, ...action.payload } };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  allProfiles: Profile[];
  allEvents: AcademicEvent[];
  getFilteredProfiles: () => Profile[];
  getMatchedProfiles: () => Profile[];
  allKeywords: string[];
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const allProfiles: Profile[] = [...professors, ...alumni];
  const allEvents = events;
  const allKeywords = ALL_KEYWORDS;

  function getFilteredProfiles(): Profile[] {
    const filtered = allProfiles.filter(p => {
      if (state.passedIds.has(p.id)) return false;
      if (state.likedIds.has(p.id)) return false;
      return true;
    });
    if (state.discoverFilter === "professor") return filtered.filter(p => p.role === "professor");
    if (state.discoverFilter === "alumni") return filtered.filter(p => p.role === "alumni");
    return filtered;
  }

  function getMatchedProfiles(): Profile[] {
    return allProfiles.filter(p => state.matchedIds.has(p.id));
  }

  return (
    <AppContext.Provider value={{ state, dispatch, allProfiles, allEvents, getFilteredProfiles, getMatchedProfiles, allKeywords }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
