import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Activities } from "./pages/Activities";
import { VenueHire } from "./pages/VenueHire";
import { TeaGarden } from "./pages/TeaGarden";
import { Contact } from "./pages/Contact";
import { Accommodation } from "./pages/Accommodation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "activities", Component: Activities },
      { path: "venue-hire", Component: VenueHire },
      { path: "tea-garden", Component: TeaGarden },
      { path: "accommodation", Component: Accommodation },
      { path: "contact", Component: Contact },
    ],
  },
]);