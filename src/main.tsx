import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@nldd/design-system/styles";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
createRoot(root).render(
  <StrictMode>
    <BrowserRouter basename="/moza-nmc-portaal/">
      <App />
    </BrowserRouter>
  </StrictMode>,
);
