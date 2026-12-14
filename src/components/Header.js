import React from "react";

// Header gets different props on each page, so every page
// can have its own title, subtitle and background image.
const Header = ({ title, subtitle, backgroundPic, fontFamily }) => {
  return (
    <header
      className="text-center py-20 px-4 bg-cover bg-center text-white"
      style={{
        backgroundColor: "#1f2a24", // shows if the image is missing
        // the dark gradient on top keeps the text readable on any photo
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(/images/${backgroundPic})`,
      }}
    >
      <h1
        className="text-4xl md:text-6xl font-bold mb-3"
        style={{ fontFamily: `${fontFamily}` }}
      >
        {title}
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mx-auto">{subtitle}</p>
    </header>
  );
};

export default Header;
