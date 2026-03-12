import { Bookmark } from "lucide-react";

export default function ListContainer({
  setOpen,
  setItem,
  items,
  setItems,
  sortMode,
}) {
  let data = [...items];

  if (sortMode === "bookmarkOnly") {
    data = data.filter((item) => item.saved);
  }

  if (sortMode === "ascend") {
    data.sort((a, b) => a.item_name.localeCompare(b.item_name));
  }

  if (sortMode === "descend") {
    data.sort((a, b) => b.item_name.localeCompare(a.item_name));
  }

  const toggleBookMark = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, saved: !item.saved } : item,
      ),
    );
  };

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between bg-[#070d18] rounded-xl px-4 py-3 transition"
        >
          {/* Left Section */}
          <div className="flex items-center gap-4">
            {/* img */}
            <div className="w-25 h-18 rounded-lg overflow-hidden bg-gray-700">
              <img
                src={item.image}
                alt={item.item_name}
                className="object-cover"
              />
            </div>

            {/* Text */}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold">{item.item_name}</h2>

                <span className="text-gray-400 text-sm">
                  ${item.item_price}
                </span>

                <span>
                  <Bookmark
                    onClick={() => toggleBookMark(item.id)}
                    className={`text-sm ${item.saved ? "text-yellow-400 fill-yellow-400" : "text-gray-500"}`}
                  />
                </span>
              </div>

              <p className="text-gray-400 text-sm max-w-125">
                {item.item_description}
              </p>
            </div>
          </div>

          {/* Right Section */}
          <button
            onClick={() => {
              setItem(item);
              setOpen(true);
            }}
            className="bg-[#261f49] hover:bg-[#261f49]/80 px-4 py-2 rounded-md text-sm cursor-pointer transition duration-300 ease-in-out"
          >
            View
          </button>
        </div>
      ))}
    </div>
  );
}
