import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import AppClass from "./AppClass";
// import App from "./App";

import "./main.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="flex justify-center">
      <div className="container">
        <AppClass msg="State using classes!" />
        {/* <App msg="State using functional component!" /> */}
      </div>
    </div>
  </StrictMode>,
);
