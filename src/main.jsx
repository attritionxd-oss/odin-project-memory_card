import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "/src/styles/index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <link rel="icon" type="image/svg+xml" href="/favicon.png" />
    <App />
  </StrictMode>,
);
