import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { Game } from "./game/Game";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Game />
    </StrictMode>,
  );
}
