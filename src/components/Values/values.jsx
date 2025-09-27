import React from "react";
import Heading from "../Heading/Heading";
import Donat_bluberry from "../../assets/images/hero3.png";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";

const values = () => {
  const LeftValues = value.slice(0, 2).map((item) => {
    return (
      <div
        key={item.id}
        className="flex md:flex-row-reverse items-center gap-5"
      >
        <div>
          <span className="justify-center items-center text-white text-3xl flex bg-gradient-to-b from-amber-600 to-amber-800 w-15 h-15 rounded-full">
            {item.icon}
          </span>
        </div>
        <div className="md:text-right">
          <h3 className="text-amber-800 font-bold text-3xl">{item.title}</h3>
          <p className=" mt-2">{item.description}</p>
        </div>
      </div>
    );
  });
  const RightValues = value.slice(2).map((item) => {
    return (
      <div key={item.id} className="flex md:flex-row items-center gap-5">
        <div>
          <span className="justify-center items-center text-white text-3xl flex bg-gradient-to-b from-amber-600 to-amber-800 w-15 h-15 rounded-full">
            {item.icon}
          </span>
        </div>
        <div className="text-left">
          <h3 className="text-amber-800 font-bold text-3xl">{item.title}</h3>
          <p className="mt-2">{item.description}</p>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading Highlight="Our" heading="Value" />
        <div className="flex md:flex-row flex-col gap-15 md:gap-3 mt-15">
          <div className="md:min-h-100 gap-15 flex flex-col justify-between">
            {LeftValues}
          </div>
          <div className="md:flex w-1/2 hidden ">
            <img src={Donat_bluberry} className="mx-auto"></img>
          </div>
          <div className="md:min-h-100 gap-15 flex flex-col justify-between">
            {RightValues}
          </div>
        </div>
      </div>
    </section>
  );
};

export default values;

const value = [
  {
    id: 1,
    title: "Percaya",
    description: "produk ini sangat di percaya oleh klien",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Berbagai Topping",
    description: "produk ini sangat di percaya oleh klien",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Keamanan Pangan",
    description: "produk ini sangat di percaya oleh klien",
    icon: <FaShieldAlt />,
  },
  {
    id: 4,
    title: "100% Halal",
    description: "produk ini sangat di percaya oleh klien",
    icon: <FaSeedling />,
  },
];
