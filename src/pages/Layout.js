import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "../components/Footer";
import { navLinks, footerLinks } from "../data/ethiopiaData";
import "./Layout.css";

// Layout wraps every route (see index.js). The Navbar and Footer stay the same,
// and <Outlet /> is where the current page gets rendered.
const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar siteName="Reactive Perspectives" links={navLinks} />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer
        siteName="Reactive Perspectives: Ethiopia"
        year={2026}
        author="Fetume Teklu"
        links={footerLinks}
      />
    </div>
  );
};

export default Layout;
