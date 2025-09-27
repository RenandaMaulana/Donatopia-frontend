import React from "react";
import Home_Donat from "../../assets/images/hero2.png";
import Button from "../Button/button";

const Hero = () => {
  return (
    <section>
      <div className=" min-h-screen max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row items-center overflow-hidden md:pt-25 pt-35 ">
        {/* Hero Content */}
        <div className="flex-1">
          <span className="bg-gradient-to-b from-amber-600 to-amber-800 hover:scale-105 text-white text-lg px-2 py-2 rounded-full">
            Donat Kualitas Terbaik...
          </span>
          <h1 className="md:text-7xl/20 text-7xl font-bold mt-8 text-amber-800">
            Lezatnya <span className="text-amber-600"> Donat </span> &
            <span className="text-amber-600"> Kue </span>Dikota Anda
          </h1>
          <p className="text-zinc-600 md:text-lg text-md max-w-[550px] mt-5 mb-10 font-semibold">
            Nikmati donat lembut dan kue-kue manis yang selalu segar dari oven.
            Terbuat dari bahan-bahan berkualitas, cita rasa istimewa, dan
            penyajian yang menggoda—cocok untuk kopi, acara spesial, atau
            sekadar untuk memanjakan diri. Pesan dengan mudah, dan rasakan
            manisnya kebahagiaan di setiap gigitan!
          </p>
          <Button content="Beli Sekarang" />
        </div>

        {/* Hero Image */}
        <div className="flex-1">
          <img
            src={Home_Donat}
            alt="Hero Images"
            className="w-full max-w-sm mx-auto md:max-w-full object-contain"
          ></img>
        </div>
      </div>
    </section>
  );
};

export default Hero;
