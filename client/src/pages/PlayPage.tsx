import { useState } from "react";
import GuessMap from "../features/game/components/GuessMap";
import type { LatLngLiteral } from "leaflet";
import { calculateDistance } from "../features/game/utils/calculateDistance";
import { calculatePoints } from "../features/game/utils/calculatePoints";

const cairo = { lat: 30.0444, lng: 31.2357 }; // مؤقت

function PlayPage() {
  const [guess, setGuess] = useState<LatLngLiteral | null>(null);
  return (
    <div>
      <GuessMap guess={guess} onGuess={setGuess} />
      {guess && (
        <p className="mt-4">
          المسافة من القاهرة: {calculateDistance(guess, cairo).toFixed(0)} كم —
          النقط: {calculatePoints(calculateDistance(guess, cairo))}
        </p>
      )}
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
