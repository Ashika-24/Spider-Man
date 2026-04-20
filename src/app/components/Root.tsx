import { Outlet } from "react-router";
import Navigation from "./Navigation";
import Footer from "./Footer";

export default function Root() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />
      <Outlet />
      <Footer />
    </div>
  );
}
