import React from "react";
import { category } from "../../data/dataset";

const WeOffers = () => {
  return (
    <div className=" p-4 ">
      <div className="py-8">
        <h1 className="text-4xl text-gray-400 font-extrabold">We Offers</h1>
      </div>
      <div className=" py-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {category?.map((item) => (
            <div
              key={item._id}
              className="border border-gray-300 rounded-lg max-w min-w-[100px] overflow-hidden hover:scale-102 transition-all duration-300 cursor-pointer hover:shadow"
            >
              <img
                src={item?.picture}
                alt={item?.name}
                loading="eager"
                decoding="async"
                className="w-full h-48 scale-105"
              />
              <p className="p-4 text-lg font-semibold text-gray-500 border-t border-gray-300">
                {item?.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeOffers;
