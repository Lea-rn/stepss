import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import FlashCards from "./flaschCards";
import Challange from "./Challange";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* <App /> */}
    <Challange />
    {/* <FlashCards /> */}
  </React.StrictMode>,
);
