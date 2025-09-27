import React from "react";
import Heading from "../Heading/Heading";
import Donat_logo from "../../assets/images/logo_donatopia-rv.png";
import Donat_tumpuk from "../../assets/images/hero1.png";
import Donat_coklat from "../../assets/images/hero2.png";
import Donat_bluberry from "../../assets/images/hero3.png";
import Button from "../Button/button";

const category = () => {
  const renderCards = Category.map((card) => {
    return (
      <div className="flex-1 basis-[300px]" key={card.id}>
        <div className="bg-amber-800 w-full min-h-[30vh] flex justify-center items-center">
          <img src={card.images}></img>
        </div>
        <div className="bg-zinc-100 pt-17 p-8">
          <h3 className="text-zinc-800 text-3xl font-bold">{card.title}</h3>
          <h3 className="text-zinc-600 mt-3 mb-9">{card.description}</h3>
          <Button content="Lihat Semua" />
        </div>
      </div>
    );
  });
  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20 text-center">
        <Heading Highlight="Shop" heading="By Category" />

        {/* Category Card */}
        <div className="flex flex-wrap gap-10 md:mt-15 mt-10">
          {renderCards}
        </div>
      </div>
    </section>
  );
};

export default category;

const Category = [
  {
    id: 1,
    title: "Donat Coklat",
    description:
      "Coklat nya Mumer dan banyak topping di atas Donat nya tersebut",
    images: Donat_coklat,
  },
  {
    id: 2,
    title: "Donat Bluberry",
    description:
      "blueberry nya Mumer dan banyak topping di atas Donat nya tersebut",
    images: Donat_bluberry,
  },
  {
    id: 3,
    title: "Donat Tumpuk",
    description:
      "blueberry nya Mumer dan banyak topping di atas Donat nya tersebut",
    images: Donat_tumpuk,
  },
  //   {
  //     id: 4,
  //     title: "Donat Logo",
  //     description:
  //       "blueberry nya Mumer dan banyak topping di atas Donat nya tersebut",
  //     images: Donat_logo,
  //   },
];
