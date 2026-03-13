import { createBrowserRouter } from "react-router";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import MainLayout from "./layouts/MainLayout";
import Discover from "./pages/Discover";
import Matches from "./pages/Matches";
import Events from "./pages/Events";
import CalendarPage from "./pages/CalendarPage";
import ProfilePage from "./pages/ProfilePage";
import MyProfile from "./pages/MyProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/app/onboarding",
    Component: Onboarding,
  },
  {
    path: "/app",
    Component: MainLayout,
    children: [
      { index: true, Component: Discover },
      { path: "discover", Component: Discover },
      { path: "matches", Component: Matches },
      { path: "events", Component: Events },
      { path: "calendar", Component: CalendarPage },
      { path: "profile", Component: MyProfile },
      { path: "profile/:id", Component: ProfilePage },
    ],
  },
]);
