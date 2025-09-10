import React from "react";
import { navItem } from "../../data/dataset";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="h-8 px-[8%] border-b border-gray-300 text-gray-400 shadow">
      <ul className=" h-full flex items-center gap-x-12 overflow-hidden">
        {navItem?.map((item, idx) => (
          <li key={idx} className="capitalize whitespace-nowrap">
            <Link to={item.link}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
