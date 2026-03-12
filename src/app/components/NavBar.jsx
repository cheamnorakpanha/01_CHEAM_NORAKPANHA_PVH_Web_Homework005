'use client'

import React from "react";

function NavBar() {
  return (
    <div className="h-16 flex items-center justify-between px-3 py-4 border-b border-white/10 bg-[#12171e] sticky top-0">
      <div className="flex items-center gap-3">
        <img
          className="w-10 h-10 rounded-full border-2 border-white"
          src="https://i.pinimg.com/736x/22/f8/b5/22f8b5c0c54def32d34a20ddd81d3ce8.jpg"
          alt="Cat avatar"
        />

        <h1 className="font-bold">Dashboard</h1>
      </div>

      <input
        type="text"
        placeholder="Search by item name ..."
        className="bg-[#1b2026] border border-white/10 px-4 py-2 rounded-lg text-sm"
      />
    </div>
  );
}

export default NavBar;
