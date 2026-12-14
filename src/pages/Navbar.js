import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Layout.css";

// Navbar with the hamburger menu from Tutorial 3.
// isOpen decides if the menu is showing on small screens.
const Navbar = ({ siteName, links }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav>
      <div className="nav-top">
        <span className="brand">{siteName}</span>
        {/* &#8801; is the hamburger icon. It only shows below 768px (see Layout.css) */}
        <button
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          &#8801;
        </button>
      </div>

      {/* the isOpen class is only added when the menu has been opened */}
      <ul className={isOpen ? "isOpen" : ""}>
        {links.map((link, index) => (
          <li key={index}>
            {/* close the menu after picking a page on mobile.
                "end" stops Home from looking active on every page */}
            <NavLink
              to={link.path}
              end={link.path === "/"}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
