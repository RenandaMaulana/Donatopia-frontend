import React from "react";

const Heading = (props) => {
  return (
    <div className="w-fit mx-auto">
      <h2 className="text-5xl text-[2.5rem] font-bold">
        <span className="text-amber-800">{props.Highlight}</span>
        <span className="text-amber-600"> {props.heading}</span>
      </h2>
      <div className="w-25 h-1 bg-amber-600 md:mt-6 mt-3 ml-auto"></div>
    </div>
  );
};

export default Heading;
