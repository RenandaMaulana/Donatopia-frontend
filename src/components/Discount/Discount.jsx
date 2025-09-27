import React from "react";
import Button from "../Button/button";
import Donat_tumpuk from "../../assets/images/hero1.png";

const Discount = () => {
  return (
    <section
      className="bg-amber-800 bg-contain bg-no-repeat bg-right"
      style={{ backgroundImage: `url(${Donat_tumpuk})` }}
    >
      <div className="  md:flex-row flex-col py-10 max-w-[1400] mx-auto px-10 flex">
        <span className="text-white md:text-9xl text-5xl font-bold transform md:-rotate-90 h-fit md:self-center">
          20%
        </span>
        <div className=" max-w-[700]">
          <h3 className="md:text-7xl text-4xl font-bold text-white">
            Diskon Pesanan Pertama!
          </h3>
          <p className="my-6 text-white">
            Nikmati diskon pesanan pertama eksklusif di situs web Donat kami.
            Belanja Donat untuk acara keluarga dan hemat banyak untuk pembelian
            pertama Anda. Pengiriman cepat dan kualitas terjamin.
          </p>

          <Button content="Dapatkan Discount" />
        </div>
      </div>
    </section>
  );
};

export default Discount;
