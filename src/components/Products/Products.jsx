import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Category from "../Category/category";
import ProductList from "../ProductList/ProductList";
import Card from "../Card/Card";
import Button from "../Button/button";

const Products = () => {
  const categories = ["Semua", "Donat", "Kue", "Biskuit"];
  const [activeTab, SetActiveTab] = useState("Semua");

  let filterenditems =
    activeTab === "Semua"
      ? ProductList
      : ProductList.filter((item) => item.category === activeTab);
  const renderCards = filterenditems.slice(0, 8).map((product) => {
    return (
      <Card
        images={product.images}
        title={product.title}
        price={product.price}
      />
    );
  });

  return (
    <section>
      <div className="max-w-[1400] mx-auto px-10 py-20">
        <Heading Highlight="Our" heading="Products" />
        <div className="flex gap-3 justify-center mt-10">
          {categories.map((Category) => {
            return (
              <button
                key={Category}
                className={` px-5 py-2 text-lg rounded-lg cursor-pointer ${
                  activeTab === Category
                    ? "bg-gradient-to-b from-amber-600 to-amber-800 text-white"
                    : "bg-zinc-300"
                }`}
                onClick={() => SetActiveTab(Category)}
              >
                {Category}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 mt-20">
          {renderCards}
        </div>
        <div className="mt-10 mx-auto w-fit">
          <Button content="Tampilkan Semua" />
        </div>
      </div>
    </section>
  );
};

export default Products;
