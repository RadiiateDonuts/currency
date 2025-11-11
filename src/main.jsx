import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Creamos el div root dinámicamente por si no existe en el index.html
let rootEl = document.getElementById("root");
if (!rootEl) {
  rootEl = document.createElement("div");
  rootEl.id = "root";
  document.body.appendChild(rootEl);
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
