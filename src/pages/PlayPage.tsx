import { useState } from "react";
import GuessMap from "../features/game/components/GuessMap";
import type { LatLngLiteral } from "leaflet";

function PlayPage() {
  const [guess, setGuess] = useState<LatLngLiteral | null>(null);
  return (
    <div>
      <GuessMap guess={guess} onGuess={setGuess} />
      <p className="mt-4">
        {guess
          ? `تخمينك: ${guess.lat.toFixed(4)}, ${guess.lng.toFixed(4)}`
          : "دوسي على الخريطة عشان تحطي الدبوس"}
      </p>

      <button
        disabled={guess === null}
        className="mt-4 bg-accent text-white px-8 py-3 rounded-xl disabled:opacity-40"
      >
        تأكيد التخمين
      </button>
    </div>
  );
}

export default PlayPage;
