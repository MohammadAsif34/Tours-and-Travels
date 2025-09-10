import React from "react";
import { Link } from "react-router-dom";
import { important_link, quick_link } from "../../data/dataset";

const FooterSection = () => {
  return (
    <>
      <EmbbedMap />
      <div className="px-[8%]  bg-emerald-400 ">
        <Footer />
        <SocialLinks />
      </div>
      <Copyrights />
    </>
  );
};

export default FooterSection;

const EmbbedMap = () => {
  return (
    <>
      <div className="bg-gray-200 h-72 flex justify-center items-center cursor-progress">
        <p className="text-gray-500 text-xl font-semibold">
          📍Google Map Location here
        </p>
      </div>
    </>
  );
};

const Footer = () => {
  return (
    <>
      <div className="py-8 grid gap-4 justify-center items-center grid-cols-1 sm:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_0.5fr_0.5fr_1fr]  ">
        <div></div>
        <div>
          <h1 className="mb-2 text-white text-2xl font-bold ">Quick Links</h1>
          <ul className="px-4 text-s text-gray-500">
            {quick_link?.map((item, idx) => (
              <li key={idx} className="py-1">
                <Link className="capitalize">{item?.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h1 className="mb-2 text-white text-2xl font-bold ">Impotant </h1>
          <ul className="px-4 text-s text-gray-500">
            {important_link?.map((item, idx) => (
              <li key={idx} className="py-1">
                <Link className="capitalize">{item?.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h1 className="mb-2 text-white text-2xl font-bold ">Get In Touch</h1>
          <ul className="px-4 text-s text-gray-500">
            <li className="py-1">
              <strong>Office Addres : </strong>123, abc, Hamilton road, Jessore
              South Asia - 700123
            </li>
            <li className="py-1">
              <strong>Whatsapp : </strong> 1234567890
            </li>
            <li className="py-1">
              <strong>Phone : </strong> 1234567890
            </li>
            <li className="py-1">
              <strong>Email : </strong> example@example.com
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

const SocialLinks = () => {
  const links = [
    { label: "instagram", icon: "bi bi-instagram", links: "" },
    { label: "facebook", icon: "bi bi-facebook", links: "" },
    { label: "youtube", icon: "bi bi-youtube", links: "" },
    { label: "twitter", icon: "bi bi-twitter-x", links: "" },
  ];
  return (
    <>
      <div className="pb-8">
        <ul className="flex justify-center items-center gap-x-6  text-emerald-500 text-xl">
          {links?.map((item, idx) => (
            <li key={idx}>
              <Link className="p-1 px-2 bg-white rounded-full ">
                <i className={`${item?.icon}`}></i>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const Copyrights = () => {
  return (
    <>
      <div className="px-[8%] py-1.5 bg-emerald-500 text-center md:flex flex-colp justify-between items-center text-sm text-white font-mono">
        <p> &copy; 2025 | Tours & Travels</p>
        <p>Made with 💞 By : Mohammad Asif </p>
      </div>
    </>
  );
};
