import React, { useState } from "react";
// import img from "../../assets2/image.png";

const HeroSection = () => {
  const hero_image = [
    "https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg",
    "https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg",
    "https://images.pexels.com/photos/247599/pexels-photo-247599.jpeg",
    "https://images.pexels.com/photos/309944/pexels-photo-309944.jpeg",
    "https://images.pexels.com/photos/945177/pexels-photo-945177.jpeg",
  ];
  const [idx, setIdx] = useState(0);
  setInterval(() => {
    if (idx < 4) setIdx(idx + 1);
    else setIdx(0);
  }, 5000);
  //   useEffect(() => {

  //   }, []);
  return (
    <>
      {/* {idx} */}
      <div className="w-full md:h-[85vh] overflow-hidden relative">
        <div
          className=" bg-emerald-200 flex transition-transform duration-1000 ease-linear"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {hero_image?.map((img, i) => (
            <div key={i} className="w-full grow shrink-0">
              <img
                src={img}
                alt=""
                decoding="async"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-fit o bject-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HeroSection;
