import React, { useState } from "react";

// One accordion item. Each one keeps track of its own open/closed state,
// so opening one doesn't open the others.
const Accordion = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-300 bg-white">
      <button
        className="w-full flex justify-between items-center px-6 py-4 text-left font-medium hover:bg-gray-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        <span className="text-xl text-green-800">{isOpen ? "-" : "+"}</span>
      </button>
      {isOpen && <div className="px-6 pb-4 text-gray-600">{content}</div>}
    </div>
  );
};

export default Accordion;
