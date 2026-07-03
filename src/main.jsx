import React from "react";
import { createRoot } from "react-dom/client";
import LovelyBells from "./LovelyBells.jsx";

const style = document.createElement("style");
style.textContent = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body { -webkit-font-smoothing: antialiased; }
`;
document.head.appendChild(style);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LovelyBells />
  </React.StrictMode>
);
