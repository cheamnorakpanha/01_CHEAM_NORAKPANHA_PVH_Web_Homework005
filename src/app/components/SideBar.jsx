'use client'

function SideBar() {
  return (
    <aside className="w-70 bg-[#12171e] p-4 mx-3 mt-3 rounded-t-lg border border-white/5">
      <p className="text-sm text-gray-400 mb-4">MENU</p>

      <ul className="space-y-2">
        <li className="p-3 bg-[#1b2027] hover:bg-[#1b2027]/20 rounded duration-300 transition ease-in-out text-sm">
          Overview
        </li>
        <li className="p-3 bg-[#1b2027] hover:bg-[#1b2027]/20 rounded duration-300 transition ease-in-out text-sm">
          Items
        </li>
        <li className="p-3 bg-[#1b2027] hover:bg-[#1b2027]/20 rounded duration-300 transition ease-in-out text-sm">
          Orders
        </li>
        <li className="p-3 bg-[#1b2027] hover:bg-[#1b2027]/20 rounded duration-300 transition ease-in-out text-sm">
          Customers
        </li>
        <li className="p-3 bg-[#1b2027] hover:bg-[#1b2027]/20 rounded duration-300 transition ease-in-out text-sm">
          Settings
        </li>
      </ul>
    </aside>
  );
}

export default SideBar;
