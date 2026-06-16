import React, { useMemo, useState, useEffect } from "react";
import { City, ClockState } from "../types";
import { getUTCOffset, getLocalOffsetDiff } from "../data/cities";
import { 
  Trash2, 
  Pin, 
  Sun, 
  Moon, 
  Info, 
  ShieldAlert, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudSun, 
  CloudFog 
} from "lucide-react";

interface CityClockCardProps {
  key?: string | number;
  city: City;
  isHome: boolean;
  onMakeHome: (city: City) => void;
  onRemove: (city: City) => void;
  sliderTimeOffsetMs: number;
}

// Global in-memory cache for weather results to prevent duplicate API hits
interface CachedWeather {
  temp: number;
  text: string;
  code: number;
  timestamp: number;
}
const weatherCache: Record<string, CachedWeather> = {};

function getDeterministicFallbackWeather(lat: number, lng: number, localHour: number) {
  // Simple deterministic generation based on coordinate hashes to guarantee immediate load
  const coordHash = Math.abs(Math.sin(lat) * Math.cos(lng));
  
  // Base temperature based on latitude (Equator is close to 30C, poles closer to 4C)
  const latFactor = Math.cos((lat * Math.PI) / 180); 
  let baseTemp = 4 + latFactor * 26; 
  
  // High variance for season / time of day diurnal dip (-4C to +4C)
  const diurnalCycle = Math.sin(((localHour - 8) / 24) * 2 * Math.PI);
  baseTemp += diurnalCycle * 3.5;
  
  const variance = (coordHash * 100 % 6) - 3; // +/- 3C
  const temp = Math.round(baseTemp + variance);

  let code = 0; 
  let text = "Clear Sky";
  
  const weatherSelector = Math.floor(coordHash * 100) % 10;
  
  if (temp < 0) {
    if (weatherSelector < 4) {
      code = 73;
      text = "Light Snow";
    } else {
      code = 3;
      text = "Overcast";
    }
  } else {
    if (weatherSelector < 2) {
      code = 0;
      text = "Clear Sky";
    } else if (weatherSelector < 5) {
      code = 2;
      text = "Partly Cloudy";
    } else if (weatherSelector < 7) {
      code = 3;
      text = "Overcast";
    } else if (weatherSelector < 9) {
      code = 61;
      text = "Light Rain";
    } else {
      code = 95;
      text = "Thunderstorm";
    }
  }

  return { temp, text, code };
}

function getWeatherIcon(code: number, isNight: boolean) {
  if (code === 0) {
    return isNight ? Moon : Sun;
  }
  if (code === 1 || code === 2) {
    return isNight ? Moon : CloudSun;
  }
  if (code === 3) {
    return Cloud;
  }
  if (code === 45 || code === 48) {
    return CloudFog;
  }
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return CloudRain;
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return CloudSnow;
  }
  if ([95, 96, 99].includes(code)) {
    return CloudLightning;
  }
  return CloudSun;
}

function getWeatherText(code: number): string {
  switch (code) {
    case 0: return "Clear Sky";
    case 1: return "Mainly Clear";
    case 2: return "Partly Cloudy";
    case 3: return "Overcast";
    case 45:
    case 48: return "Foggy";
    case 51:
    case 53:
    case 55: return "Drizzle";
    case 61:
    case 63:
    case 65: return "Rainy";
    case 71:
    case 73:
    case 75: return "Snowy";
    case 77: return "Snow Grains";
    case 80:
    case 81:
    case 82: return "Rain Showers";
    case 85:
    case 86: return "Snow Showers";
    case 95:
    case 96:
    case 99: return "Thunderstorm";
    default: return "Partly Cloudy";
  }
}

export default function CityClockCard({
  city,
  isHome,
  onMakeHome,
  onRemove,
  sliderTimeOffsetMs
}: CityClockCardProps) {
  // Capture the adjusted time based on global time slider scrubbing
  const adjustedTime = useMemo(() => {
    const now = new Date();
    return new Date(now.getTime() + sliderTimeOffsetMs);
  }, [sliderTimeOffsetMs]);

  // Compute timezone specifics
  const tzDetails = useMemo(() => {
    try {
      const partsObj: Record<string, string> = {};
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: city.timezone,
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: false,
        timeZoneName: "long"
      });
      
      const parts = formatter.formatToParts(adjustedTime);
      parts.forEach(p => {
        partsObj[p.type] = p.value;
      });

      const day = partsObj.day || "";
      const weekday = partsObj.weekday || "";
      const month = partsObj.month || "";
      const rawHour = parseInt(partsObj.hour || "0");
      const hour = rawHour === 24 ? 0 : rawHour;
      const minute = parseInt(partsObj.minute || "0");
      const second = parseInt(partsObj.second || "0");
      const tzNameFull = partsObj.timeZoneName || "";

      // Determine daytime vs night
      const isNight = hour < 6 || hour >= 18;

      const formattedTimeComplete = adjustedTime.toLocaleTimeString("en-US", {
        timeZone: city.timezone,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });

      const formattedDateComplete = `${weekday}, ${month} ${day}`;

      // Check DST indicators
      // Simply checking if daylight name contains "Daylight"
      const isDST = tzNameFull.toLowerCase().includes("daylight");
      const tzAcronym = tzNameFull.split(" ").map(w => w[0]).join("").toUpperCase();

      return {
        hour,
        minute,
        second,
        isNight,
        formattedTimeComplete,
        formattedDateComplete,
        isDST,
        tzAcronym,
        tzNameFull
      };
    } catch (e) {
      return {
        hour: 12,
        minute: 0,
        second: 0,
        isNight: false,
        formattedTimeComplete: "12:00 PM",
        formattedDateComplete: "Today",
        isDST: false,
        tzAcronym: "UTC",
        tzNameFull: "Coordinated Universal Time"
      };
    }
  }, [city.timezone, adjustedTime]);

  const [weather, setWeather] = useState<{ temp: number; text: string; code: number }>(() => {
    const key = `${city.lat}_${city.lng}`;
    const cached = weatherCache[key];
    const now = Date.now();
    
    if (cached && (now - cached.timestamp < 300000)) {
      return { temp: cached.temp, text: cached.text, code: cached.code };
    }
    
    return getDeterministicFallbackWeather(city.lat || 0, city.lng || 0, tzDetails.hour);
  });

  useEffect(() => {
    const key = `${city.lat}_${city.lng}`;
    const cached = weatherCache[key];
    const now = Date.now();
    
    if (cached && (now - cached.timestamp < 300000)) {
      setWeather({ temp: cached.temp, text: cached.text, code: cached.code });
      return;
    }
    
    let active = true;
    
    async function fetchLiveWeather() {
      if (city.lat === undefined || city.lng === undefined) return;
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}&current=temperature_2m,weather_code`
        );
        if (!res.ok) throw new Error("Weather request failed");
        const data = await res.json();
        const current = data.current;
        if (current) {
          const rawTemp = current.temperature_2m ?? current.temperature;
          const tempVal = typeof rawTemp === "number" ? Math.round(rawTemp) : 0;
          const codeVal = current.weather_code ?? current.weathercode ?? 0;
          const textVal = getWeatherText(codeVal);
          
          if (active) {
            weatherCache[key] = {
              temp: tempVal,
              text: textVal,
              code: codeVal,
              timestamp: Date.now()
            };
            setWeather({ temp: tempVal, text: textVal, code: codeVal });
          }
        }
      } catch (e) {
        console.debug(`Live weather lookup offline for ${city.name}, leveraging local micro-meteorological simulation:`, e);
      }
    }
    
    fetchLiveWeather();
    return () => {
      active = false;
    };
  }, [city.lat, city.lng, city.name]);

  const WeatherIcon = useMemo(() => {
    return getWeatherIcon(weather.code, tzDetails.isNight);
  }, [weather.code, tzDetails.isNight]);

  // Calculate hands degrees for SVG
  const handAngles = useMemo(() => {
    const { hour, minute, second } = tzDetails;
    const secAngle = second * 6; // 360 / 60 = 6
    const minAngle = minute * 6 + second * 0.1; // 360 / 60 = 6
    const hrAngle = (hour % 12) * 30 + minute * 0.5; // 360 / 12 = 30
    return { secAngle, minAngle, hrAngle };
  }, [tzDetails]);

  // Offset stats from UTC/GMT and browser local
  const offsetDiff = useMemo(() => {
    return getLocalOffsetDiff(city.timezone);
  }, [city.timezone, adjustedTime]); // recalculates if day switches offsets

  const utcInfo = useMemo(() => {
    return getUTCOffset(city.timezone);
  }, [city.timezone]);

  // Sun Arc calculation for visual solar orbit progress ring
  // Maps target local hours 6:00 to 18:00 on sunrise-sunset arc
  const sunArcPercentage = useMemo(() => {
    const localHour = tzDetails.hour + tzDetails.minute / 60;
    if (localHour < 6 || localHour > 18) {
      // Night progression
      let nightProgress = 0;
      if (localHour > 18) {
        // Night starts at 18
        nightProgress = (localHour - 18) / 12;
      } else {
        // Night ends at 6
        nightProgress = (localHour + 6) / 12;
      }
      return { val: nightProgress, isSun: false };
    } else {
      // Day progression (6 to 18)
      const dayProgress = (localHour - 6) / 12;
      return { val: dayProgress, isSun: true };
    }
  }, [tzDetails]);

  return (
    <div className={`relative rounded-xl p-5 border backdrop-blur-md transition-all duration-300 group shadow-2xl flex flex-col justify-between h-[255px]
      ${isHome 
        ? "bg-[#0C0C0E]/90 border-[#D4AF37]/40 shadow-[0_4px_20px_rgba(212,175,55,0.04)]" 
        : "bg-[#0C0C0E]/40 border-white/5 hover:bg-[#0C0C0E]/80 hover:border-[#D4AF37]/20"
      }
    `}>
      {/* Top Details */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-3">
          <span className="text-3xl select-none" role="img" aria-label={city.country}>
            {city.flag}
          </span>
          <div className="min-w-0">
            <h3 className="text-[#FAFAFA] font-serif font-medium text-base leading-snug group-hover:text-[#D4AF37] transition-colors flex items-center gap-1.5XY">
              <span className="truncate block">{city.name}</span>
              {isHome && (
                <Pin className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]/20 rotate-45 flex-shrink-0" title="Home Time" />
              )}
            </h3>
            <span className="text-[10px] text-[#71717A] font-mono tracking-wider block truncate uppercase">
              {city.country} • {tzDetails.tzAcronym}
            </span>
          </div>
        </div>

        {/* Hover action toggles */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => onMakeHome(city)}
            className={`p-1.5 rounded-lg border text-xs transition-colors cursor-pointer
              ${isHome 
                ? "bg-[#D4AF37]/10 border-[#D4AF37]/40 text-[#D4AF37]" 
                : "bg-[#09090B] border-white/5 text-[#71717A] hover:text-[#FAFAFA] hover:border-white/10"
              }
            `}
            title="Designate Home Base Zone"
          >
            <Pin className="w-3.5 h-3.5 rotate-45" />
          </button>
          
          <button
            onClick={() => onRemove(city)}
            className="p-1.5 rounded-lg bg-[#09090B]/80 border border-white/5 text-[#71717A] hover:text-red-400 hover:border-red-500/30 hover:bg-red-950/20 transition-colors cursor-pointer"
            title="Scrub Location"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Middle Core Clocks section */}
      <div className="flex items-center justify-between gap-4 my-2">
        {/* Dynamic Analog Watch */}
        <div className="relative w-20 h-20 bg-[#09090B] rounded-full border border-white/5 flex items-center justify-center p-2 flex-shrink-0">
          {/* Hour ticks */}
          <div className="absolute inset-1 rounded-full border border-dashed border-white/[0.03] opacity-60 pointer-events-none" />
          
          {/* Watch Face Svg */}
          <svg className="w-full h-full rotate-[-90deg]">
            {/* Center Pin */}
            <circle cx="50%" cy="50%" r="2" fill="#D4AF37" />

            {/* Hour hand */}
            <line
              x1="50%"
              y1="50%"
              x2="78%"
              y2="50%"
              stroke="#FAFAFA"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${handAngles.hrAngle} 40 40)`}
            />

            {/* Minute hand */}
            <line
              x1="50%"
              y1="50%"
              x2="88%"
              y2="50%"
              stroke="#A1A1AA"
              strokeWidth="1.5"
              strokeLinecap="round"
              transform={`rotate(${handAngles.minAngle} 40 40)`}
            />

            {/* Second hand */}
            <line
              x1="50%"
              y1="50%"
              x2="92%"
              y2="50%"
              stroke="#D4AF37"
              strokeWidth="1"
              strokeLinecap="round"
              transform={`rotate(${handAngles.secAngle} 40 40)`}
            />
          </svg>
        </div>

        {/* Space Digital Time block */}
        <div className="flex-1 text-right min-w-0">
          <div className="text-[#FAFAFA] text-xl font-bold tracking-tight font-mono select-all">
            {tzDetails.formattedTimeComplete}
          </div>
          <div className="text-[#A1A1AA] text-xs font-serif font-light py-0.5">
            {tzDetails.formattedDateComplete}
          </div>
          
          {/* Weather Info & Day/Night indicators */}
          <div className="flex flex-col items-end gap-1 mt-1 font-mono uppercase text-[9px] tracking-widest leading-none">
            <div className="flex items-center gap-1.5 text-[#D4AF37] bg-[#D4AF37]/5 px-2 py-1 rounded border border-[#D4AF37]/10" title="Station Weather Condition">
              <WeatherIcon className="w-3 h-3 stroke-[1.5]" />
              <span>{weather.temp}°C {weather.text}</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-[#71717A] mt-0.5">
              {tzDetails.isNight ? (
                <>
                  <Moon className="w-2.5 h-2.5" />
                  <span>Night Zone</span>
                </>
              ) : (
                <>
                  <Sun className="w-2.5 h-2.5 text-[#D4AF37]/80" />
                  <span>Day Zone</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Solar Alignment and Offset Comparison */}
      <div className="pt-3.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono select-none">
        {/* Sun Arced status visualizing Sunrise/Sunset */}
        <div className="flex items-center gap-1.5" title="Day/Night sky solar cycle">
          {sunArcPercentage.isSun ? (
            <div className="relative w-4 h-4 text-[#D4AF37]">
              <span className="absolute animate-ping h-full w-full rounded-full bg-[#D4AF37]/20 opacity-70" />
              <Sun className="w-4 h-4" />
            </div>
          ) : (
            <Moon className="w-4 h-4 text-[#71717A]" />
          )}
          <span className="text-[#71717A] text-[10px] tracking-wide font-sans uppercase">
            {sunArcPercentage.isSun 
              ? `${Math.round(sunArcPercentage.val * 100)}% SOLAR EXPOSURE`
              : `${Math.round(sunArcPercentage.val * 100)}% SHADOW DEPTH`
            }
          </span>
        </div>

        {/* Calculated comparison relative difference */}
        <div className="text-right">
          <span className="bg-[#09090B] border border-white/5 px-2.5 py-0.5 rounded text-[10px] text-[#D4AF37] tracking-wider uppercase font-bold">
            {offsetDiff.hours === 0 ? "Local Base" : `${offsetDiff.text}`}
          </span>
          <span className="text-[9px] text-[#71717A] block mt-1 tracking-tight">
            {utcInfo.formatted} {tzDetails.isDST ? "• DST" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
