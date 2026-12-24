import { useEffect, useState } from "react";
import SnowCanvas, { type SnowMode } from "./SnowCanvas";

const SNOW_MODES: SnowMode[] = ["gentle", "blizzard", "off"];

const SNOW_LABELS: Record<SnowMode, string> = {
  off: "Off",
  gentle: "Gentle",
  blizzard: "Blizzard",
};

function getInitialSnowMode(): SnowMode {
  const saved = localStorage.getItem("snowMode");
  if (saved === "off" || saved === "gentle" || saved === "blizzard") {
    return saved;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "off";
  }
  return "gentle";
}

export default function SnowToggle() {
  const [snowMode, setSnowMode] = useState<SnowMode>(getInitialSnowMode);

  useEffect(function () {
    localStorage.setItem("snowMode", snowMode);
  }, [snowMode]);

  function handleCycleSnow() {
    setSnowMode(function (current) {
      const nextIndex = (SNOW_MODES.indexOf(current) + 1) % SNOW_MODES.length;
      return SNOW_MODES[nextIndex];
    });
  }

  return (
    <>
      <SnowCanvas mode={snowMode} />
      <button
        type="button"
        className="snow-toggle"
        onClick={handleCycleSnow}
        aria-label={`Snow intensity: ${SNOW_LABELS[snowMode]}. Click to change.`}
        title={`Snow: ${SNOW_LABELS[snowMode]}`}
      >
        ❄️ {SNOW_LABELS[snowMode]}
      </button>
    </>
  );
}
