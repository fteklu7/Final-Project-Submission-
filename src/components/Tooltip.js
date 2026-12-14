import React from "react";

// Tooltip from the case study. It wraps whatever is passed in as children
// and shows the content prop when you hover over it (Tailwind group-hover).
const Tooltip = ({ children, content }) => {
  return (
    <span className="relative group inline-block cursor-help">
      {children}
      <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-sm p-2 rounded w-48 text-center z-10">
        {content}
      </span>
    </span>
  );
};

export default Tooltip;
