'use client'

import { useState } from "react";
import DetailButtonComponenet from "./components/DetailButtonComponenet";
import ListContainer from "./components/ListContainer";
import SortButtonComponent from "./components/SortButtonComponent";
import { items as initialItems } from "./items";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(null);
  const [sortMode, setSortMode] = useState("");
  const [items, setItems] = useState(initialItems);

  return (
    <div className="min-h-screen bg-[#070d18] text-white px-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <DetailButtonComponenet
          open={open}
          setOpen={setOpen}
          item={item}
          setSortMode={setSortMode}
        />

        <SortButtonComponent
          sortMode={sortMode}
          setSortMode={setSortMode}
        />
      </div>

      {/* List Container */}
      <ListContainer
        setOpen={setOpen}
        setItem={setItem}
        items={items}
        setItems={setItems}
        sortMode={sortMode} />
    </div>
  );
}