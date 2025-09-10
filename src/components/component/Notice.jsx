import React from "react";

const Notice = () => {
  return (
    <div className="h-6 px-[8%] bg-gray-300 text-sm flex  items-center">
      <div className=" w-full">
        <marquee behavior="" direction="right">
          <span className="text-orange-600">notice</span>
        </marquee>
      </div>
    </div>
  );
};

export default Notice;
