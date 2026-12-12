import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import Challange from "./Challange";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* <App /> */}
    <Challange />
  </React.StrictMode>,
);
