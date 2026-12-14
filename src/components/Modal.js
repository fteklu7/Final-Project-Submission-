import React from "react";
import "../App.css";

// Reusable modal. The parent page owns the state (show / onClose)
// and passes in whatever should be shown inside as children.
const Modal = ({ show, onClose, title, children }) => {
  // nothing to render when the modal is closed
  if (!show) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* stopPropagation so clicking inside the box doesn't close it */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4 text-green-900">{title}</h2>
        {children}
        <button
          onClick={onClose}
          className="bg-green-800 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;
