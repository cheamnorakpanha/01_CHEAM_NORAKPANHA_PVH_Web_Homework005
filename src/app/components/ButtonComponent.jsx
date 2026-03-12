import React from "react";

export default function ButtonComponent({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white hover:bg-white/90 text-black px-4 py-2 rounded-md transition duration-300 ease-in-out"
    >
      {children}
    </button>
  );
}
