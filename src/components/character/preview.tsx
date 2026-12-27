import { createRoot } from "react-dom/client";
import { OwnerCharacter } from "./OwnerCharacter";

// Dev-only page: http://localhost:5173/character-preview.html
createRoot(document.getElementById("root")!).render(<OwnerCharacter className="stage" />);
