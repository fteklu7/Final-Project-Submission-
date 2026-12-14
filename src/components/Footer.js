import React from "react";

// Common footer for every page. The text and links come in through props
// (the case study's footer was hard-coded, so this fixes that).
const Footer = ({ siteName, year, author, links }) => {
  return (
    <footer className="bg-gray-900 text-white p-6 text-center mt-12">
      <p className="mb-2">
        &copy; {year} {siteName}. Built by {author} for CIT 31300.
      </p>
      <p className="text-sm text-gray-300">
        {links.map((link, index) => (
          <span key={index}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-yellow-300 mx-2"
            >
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
};

export default Footer;
