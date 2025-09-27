import React from "react";
import Navbar from "../navbar/Navbar";
import Hero from "../Hero/Hero";
import Category from "../Category/category";
import Values from "../Values/values";
import Products from "../Products/Products";
import Discount from "../Discount/Discount";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Category />
      <Values />
      <Products />
      <Discount />
    </div>
  );
};

export default Home;
