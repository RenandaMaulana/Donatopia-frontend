import React from "react";
import ReactDOM from "react-dom/client";
import App from "../../App";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);

// Sembunyikan loader setelah React selesai render
const loader = document.getElementById("loader");
if (loader) {
  loader.style.display = "none";
}

export default spinner;
