import React, { useMemo } from "react";
import { City } from "../types";
import { getUTCOffset } from "../data/cities";
import { MapPin, Sun, Moon } from "lucide-react";

interface WorldClockMapProps {
  selectedCities: City[];
  activeCity: City | null;
  onSelectCity: (city: City) => void;
  sliderTimeOffsetMs: number; // For time-scrub scrubbing
}

export default function WorldClockMap({
  selectedCities,
  activeCity,
  onSelectCity,
  sliderTimeOffsetMs
}: WorldClockMapProps) {
  // Compute target time for day/night map shadow
  const now = useMemo(() => {
    const d = new Date();
    return new Date(d.getTime() + sliderTimeOffsetMs);
  }, [sliderTimeOffsetMs]);

  // Subsolar point (simplistic calculation)
  // At UTC 12, sun is at 0 degrees longitude
  // At UTC 0, sun is at 180 degrees
  const subsolarLng = useMemo(() => {
    const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
    // Earth rotates 15 degrees per hour
    // Lng = 180 - (utcHours * 15)
    let lng = 180 - utcHours * 15;
    if (lng > 180) lng -= 360;
    if (lng < -180) lng += 360;
    return lng;
  }, [now]);

  // Convert lat/lng to Equirectangular SVG percentage coordinates
  const getXY = (lat: number, lng: number) => {
    // Equirectangular projection
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x, y };
  };

  // Approximate continents drawing for minimalist representation
  // This delivers high-end vector look without huge GeoJSON libraries
  const continentPaths = [
    // North America
    "M 10 20 L 25 10 L 32 15 L 35 25 L 38 40 L 28 50 L 22 45 L 20 52 L 18 50 L 22 38 Z",
    // South America
    "M 26 53 L 30 54 L 33 60 L 32 68 L 29 78 L 26 82 L 25 78 L 23 68 L 24 60 Z",
    // Eurasia
    "M 38 18 L 46 22 L 55 15 L 70 12 L 82 18 L 86 28 L 78 35 L 74 38 L 70 52 L 62 48 L 52 49 L 44 45 L 37 32 Z",
    // Africa
    "M 41 47 L 48 45 L 53 48 L 54 58 L 50 64 L 48 74 L 47 78 L 44 70 L 41 62 L 39 52 Z",
    // Australia
    "M 74 65 L 78 64 L 84 68 L 85 75 L 78 78 L 74 72 Z",
    // Greenland
    "M 28 8 L 34 5 L 36 12 L 30 14 Z"
  ];

  // Calculate the path of the daylight/night terminator wave
  // Represented simply by two gradient panels or a sine wave matching seasonal variations
  const nightOverlayX = useMemo(() => {
    // subsolarLng is where noon is (center of daylight)
    // Night is on the opposite side (midpoint is subsolarLng + 180 or -180)
    const oppositeLng = subsolarLng > 0 ? subsolarLng - 180 : subsolarLng + 180;
    // Map oppositeLng to percentage
    const nightCenterXPercent = ((oppositeLng + 180) / 360) * 100;
    return nightCenterXPercent;
  }, [subsolarLng]);

  return (
    <div className="relative w-full rounded-xl bg-[#0C0C0E]/50 p-6 border border-white/5 overflow-hidden shadow-2xl backdrop-blur-md">
      {/* Absolute Glow Background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/2 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/[0.01]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header and Live stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-sm font-serif uppercase tracking-widest text-white flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
            </span>
            Geospatial Orbit & Day-Night Shadow
          </h2>
          <p className="text-[10px] text-[#71717A] tracking-wider uppercase mt-1">
            Synchronized night shadow sweeps with Earth's rotation (15°/hour).
          </p>
        </div>

        <div className="flex items-center gap-4 bg-[#09090B]/80 border border-white/5 px-4 py-2 rounded-lg text-[10px] font-mono uppercase tracking-wider text-[#A1A1AA]">
          <div className="flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Day Zone</span>
          </div>
          <div className="w-px h-3 bg-white/5" />
          <div className="flex items-center gap-1.5">
            <Moon className="w-3.5 h-3.5 text-[#71717A]" />
            <span>Night Zone</span>
          </div>
        </div>
      </div>

      {/* Map Stage Container */}
      <div className="relative w-full aspect-[2/1] bg-[#09090B]/60 rounded-xl border border-white/5 overflow-hidden group">
        
        {/* SVG Projection Map */}
        <svg
          viewBox="0 0 100 50"
          className="w-full h-full select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Grid Lines */}
          <g stroke="rgba(255,255,255,0.03)" strokeWidth="0.1" strokeDasharray="1 1">
            <line x1="0" y1="25" x2="100" y2="25" /> {/* Equator */}
            <line x1="50" y1="0" x2="50" y2="50" /> {/* Prime Meridian */}
            <line x1="25" y1="0" x2="25" y2="50" />
            <line x1="75" y1="0" x2="75" y2="50" />
          </g>

          {/* Minimalist Continents Outline */}
          <g fill="rgba(212, 175, 55, 0.03)" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="0.25">
            {continentPaths.map((path, i) => (
              <path key={i} d={path} className="transition-all duration-300 hover:fill-[#D4AF37]/10" />
            ))}
          </g>

          {/* Animated Solar Noon Marker */}
          <g>
            <circle
              cx={((subsolarLng + 180) / 360) * 100}
              cy="25"
              r="2"
              fill="url(#solarGlow)"
              opacity="0.25"
              className="animate-pulse"
            />
            <circle
              cx={((subsolarLng + 180) / 360) * 100}
              cy="25"
              r="0.5"
              fill="#D4AF37"
            />
          </g>

          {/* Definitions for map gradients */}
          <defs>
            <radialGradient id="solarGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>
            
            {/* Smooth sunset/sunrise transition gradients */}
            <linearGradient id="nightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#09090B" stopOpacity="0" />
              <stop offset="25%" stopColor="#09090B" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#09090B" stopOpacity="0.85" />
              <stop offset="75%" stopColor="#09090B" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Day/Night Solar Shadow overlay */}
          {/* We create a shadow field centred at nightOverlayX that covers 50% width of the map (180 degrees) */}
          <rect
            x={nightOverlayX - 25}
            y="0"
            width="50"
            height="50"
            fill="url(#nightGradient)"
            className="transition-all duration-300 pointer-events-none"
          />

          {/* In case of wrap-around bounds overflow */}
          {nightOverlayX - 25 < 0 ? (
            <rect
              x={100 + (nightOverlayX - 25)}
              y="0"
              width="50"
              height="50"
              fill="url(#nightGradient)"
              className="transition-all duration-300 pointer-events-none"
            />
          ) : null}

          {nightOverlayX + 25 > 100 ? (
            <rect
              x="0"
              y="0"
              width={(nightOverlayX + 25) - 100}
              height="50"
              fill="url(#nightGradient)"
              className="transition-all duration-300 pointer-events-none"
            />
          ) : null}
        </svg>

        {/* HTML overlay pins for high interaction quality & animations */}
        {selectedCities.map((city) => {
          const { x, y } = getXY(city.lat, city.lng);
          const isActive = activeCity?.id === city.id;
          
          return (
            <button
              id={`map-pin-${city.id}`}
              key={city.id}
              onClick={() => onSelectCity(city)}
              style={{ top: `${y}%`, left: `${x}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 p-1 flex flex-col items-center group/pin transition-all duration-300`}
            >
              {/* Pulsing indicator */}
              <div className="relative flex items-center justify-center">
                {isActive && (
                  <span className="absolute inline-flex h-6 w-6 rounded-full bg-[#D4AF37]/35 animate-ping" />
                )}
                
                <div
                  className={`relative flex items-center justify-center rounded-full border shadow-lg transition-transform duration-300 group-hover/pin:scale-125
                    ${isActive 
                      ? "bg-[#D4AF37] border-white text-[#09090B] p-1" 
                      : "bg-[#0C0C0E]/95 border-white/10 hover:border-[#D4AF37]/80 p-0.5 text-[#A1A1AA]"
                    }
                  `}
                >
                  <MapPin className={`${isActive ? "w-3 h-3" : "w-2.5 h-2.5"}`} />
                </div>
              </div>

              {/* City Name Tooltip */}
              <div className="absolute top-5 bg-[#0C0C0E] border border-white/5 text-white rounded-lg px-2.5 py-1 text-[10px] tracking-wide pointer-events-none opacity-0 translate-y-2 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100 transition-all duration-200 shadow-xl whitespace-nowrap z-20">
                <span className="mr-1">{city.flag}</span>
                <span className="font-serif font-medium">{city.name}</span>
                <span className="text-[#A1A1AA] pl-1 font-mono text-[9px] font-semibold">({getUTCOffset(city.timezone).formatted})</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* active details bar */}
      {activeCity && (
        <div className="mt-4 p-4 rounded-xl bg-[#09090B]/60 border border-white/5 flex items-center justify-between text-xs transition-opacity duration-350">
          <div className="flex items-center gap-3">
            <span className="text-xl">{activeCity.flag}</span>
            <div>
              <span className="font-serif font-medium text-white">{activeCity.name}</span>
              <span className="text-[#71717A] text-[10px] block font-mono uppercase tracking-wider mt-0.5">
                Latitude: {activeCity.lat.toFixed(4)}° N | Longitude: {activeCity.lng.toFixed(4)}° W
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <span className="text-[#D4AF37] font-mono font-bold text-xs uppercase tracking-widest block">
              {getUTCOffset(activeCity.timezone).formatted}
            </span>
            <span className="text-[#71717A] text-[10px] block font-mono uppercase tracking-wider mt-0.5">
              {new Date().toLocaleTimeString("en-US", { timeZone: activeCity.timezone, timeStyle: "short" })} Local Station Time
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
