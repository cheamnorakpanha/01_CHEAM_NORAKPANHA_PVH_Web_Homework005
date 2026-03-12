import React from "react";
import ButtonComponent from "./ButtonComponent";

export default function DetailButtonComponenet({
  open,
  setOpen,
  item,
  setSortMode,
}) {
  return (
    <div>
      <ButtonComponent
        onClick={() => {
          setOpen(false);
          setSortMode("");
        }}
      >
        Back
      </ButtonComponent>
      {open && item && (
        <dialog
          open
          className="w-full h-full flex justify-center items-center absolute inset-0 bg-[#0a0e17]/75 p-5 rounded-md"
        >
          <div className="w-120 h-auto bg-[#0a0e17] rounded-3xl p-5 border border-white/10 text-white">
            <button
              onClick={() => setOpen(!open)}
              className="float-end py-2 px-4 bg-[#0a0e17] rounded-lg border border-white/10 cursor-pointer"
            >
              Close
            </button>
            <div className="text-lg mb-5 font-bold">Item Details</div>
            <div className="mb-2">
              <span className="font-bold">ID: </span> {item.id}
            </div>
            <div className="mb-2">
              <span className="font-bold">Name: </span> {item.item_name}
            </div>
            <div className="mb-2">
              <span className="font-bold">Price: </span> ${item.item_price}
            </div>
            <div className="mb-2">
              <span className="font-bold">Description: </span>
            </div>
            <div className="mb-2">{item.item_description}</div>
          </div>
        </dialog>
      )}
    </div>
  );
}
