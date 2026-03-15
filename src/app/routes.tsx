import { createBrowserRouter } from "react-router";
import { Dashboard } from "./screens/Dashboard";
import { ChatSearch } from "./screens/ChatSearch";
import { Automations } from "./screens/Automations";
import { Results } from "./screens/Results";
import { Analytics } from "./screens/Analytics";
import { MapView } from "./screens/MapView";
import { Profile } from "./screens/Profile";
import { Notifications } from "./screens/Notifications";
import { NotFound } from "./screens/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Dashboard,
  },
  {
    path: "/chat",
    Component: ChatSearch,
  },
  {
    path: "/automations",
    Component: Automations,
  },
  {
    path: "/results",
    Component: Results,
  },
  {
    path: "/analytics",
    Component: Analytics,
  },
  {
    path: "/map",
    Component: MapView,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "/notifications",
    Component: Notifications,
  },
  {
    path: "*",
    Component: NotFound,
  }
]);