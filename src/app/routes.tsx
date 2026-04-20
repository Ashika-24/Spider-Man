import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./pages/Home";
import GardenCafe from "./pages/GardenCafe";
import GamingArena from "./pages/GamingArena";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "garden-cafe", Component: GardenCafe },
      { path: "gaming-arena", Component: GamingArena },
      { path: "booking", Component: Booking },
      { path: "contact", Component: Contact },
    ],
  },
]);
