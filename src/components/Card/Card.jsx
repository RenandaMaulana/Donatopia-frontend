import React from "react";
import { FaHeart, FaPlus, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Button from "../Button/button";

const Card = ({ images, title, price }) => {
  return (
    <div className="">
      <div className="bg-amber-600 flex justify-between p-5 rounded-t-lg">
        <span className="bg-amber-400 text-xl text-white rounded-lg md:text-xl hover:scale-105 hover:from-amber-400 px-4 py-3 cursor-pointer">
          <FaHeart />
        </span>
        <button className=" bg-amber-400 text-xl text-white rounded-lg md:text-xl hover:scale-105 hover:from-amber-400 px-4 py-3 cursor-pointer">
          <FaPlus />
        </button>
      </div>
      <div className="bg-amber-600 w-full h-72 p-5">
        <img
          src={images}
          className="w-full h-full mx-auto object-contain"
          alt=""
        ></img>
      </div>
      <div className="bg-zinc-100 pt-10 p-5 text-center">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="text-2xl font-bold mb-5">Rp.{price}</p>
        <Button content="Beli Sekarang" />
      </div>
    </div>
  );
};

export default Card;
