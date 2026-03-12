'use client'

import { ArrowDownAZ, ArrowUpAZ, BookMarked } from "lucide-react";

export default function SortButtonComponent({ sortMode, setSortMode }) {
  return (
    <div className="flex gap-4 text-gray-400 text-sm">
      {/* BookMark Button */}
      <button
        onClick={() => setSortMode("bookmarkOnly")}
        className={`flex gap-2 hover:text-yellow-500 transition duration-300 ease-in-out ${
          sortMode === "bookmarkOnly" ? "text-yellow-400" : "text-white"
        }`}
      >
        Your Bookmark
        <BookMarked />
      </button>

      {/* Ascending Button */}
      <button
        onClick={() => setSortMode("ascend")}
        className={`hover:text-yellow-500 transition duration-300 ease-in-out ${
          sortMode === "ascend" ? "text-yellow-400" : "text-white"
        }`}
      >
        <ArrowDownAZ />
      </button>

      {/* Descending Button */}
      <button
        onClick={() => setSortMode("descend")}
        className={`hover:text-yellow-500 transition duration-300 ease-in-out ${
          sortMode === "descend" ? "text-yellow-400" : "text-white"
        }`}
      >
        <ArrowUpAZ />
      </button>
    </div>
  );
}
