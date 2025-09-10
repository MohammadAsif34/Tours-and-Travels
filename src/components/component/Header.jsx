import React from "react";
import Notice from "./Notice";

const Header = () => {
  return (
    <>
      {/* <Notice /> */}
      <div className="h-16 px-[8%] bg-emerald-500 flex justify-between items-center">
        <div>
          <p className="text-xl font-semibold font-serif text-white">
            Tours & Travel
          </p>
        </div>
        <div className="hidden md:flex items-center gap-x-20  text-white">
          <ul className="flex gap-x-12">
            <li>Enquiry</li>
            <li>Helpline</li>
            <li>whatsapp</li>
          </ul>
          <button className="px-6 py-1 font-semibold text-white border-2 border-white rounded-full hover:bg-white hover:text-emerald-500  cursor-pointer transition-all duration-500 ease-in-out">
            Contact Us
          </button>
        </div>
        <div className=" md:hidden text-2xl text-white cursor-pointer">
          <i className="bi-list "></i>
        </div>
      </div>
    </>
  );
};

export default Header;
