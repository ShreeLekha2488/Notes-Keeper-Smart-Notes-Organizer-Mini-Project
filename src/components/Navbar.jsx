// src/components/Navbar.jsx

import React from "react";

const Navbar = ({ search, setSearch }) => {
  return (
    <div className="flex items-center gap-3">

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search notes..."
        className="w-[600px] border border-gray-400 px-3 py-1 rounded-md outline-none focus:border-black"
      />

    </div>
  );
};

export default Navbar;