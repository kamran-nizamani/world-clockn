import React, { useState, useEffect, useMemo } from "react";
import { City } from "./types";
import { defaultCities, allAvailableCities, getUTCOffset } from "./data/cities";
import WorldClockMap from "./components/WorldClockMap";
import CityClockCard from "./components/CityClockCard";
import MeetingPlanner from "./components/MeetingPlanner";
import GeminiCompanion from "./components/GeminiCompanion";
import AlarmManager from "./components/AlarmManager";
import { 
  Globe, 
  Search, 
  Plus, 
  Calendar, 
  Sparkles, 
  Settings2, 
  Clock, 
  RotateCcw, 
  Sliders, 
  HelpCircle,
  BellRing,
  Award
} from "lucide-react";

export default function App() {
  // Chronological Dashboard states
  const [selectedCities, setSelectedCities] = useState<City[]>(() => {
    const saved = localStorage.getItem("selected_clock_cities");
    return saved ? JSON.parse(saved) : defaultCities;
  });
  
  const [homeCityId, setHomeCityId] = useState<string>(() => {
    return localStorage.getItem("home_clock_city_id") || "1"; // Default London
  });

  const [activeCity, setActiveCity] = useState<City | null>(null);
  const [sliderOffsetMin, setSliderOffsetMin] = useState<number>(0); // slider offset in minutes (-1440 to 1440)
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"clocks" | "planner" | "ai" | "alarms">("clocks");
  const [sortBy, setSortBy] = useState<"offset" | "name" | "geo">("offset");
  const [currentTime, setCurrentTime] = useState(new Date());

  // Background ticker for exact real-time sweep synchronisation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("selected_clock_cities", JSON.stringify(selectedCities));
  }, [selectedCities]);

  useEffect(() => {
    localStorage.setItem("home_clock_city_id", homeCityId);
  }, [homeCityId]);

  // Set default active city
  useEffect(() => {
    if (selectedCities.length > 0 && !activeCity) {
      const home = selectedCities.find(c => c.id === homeCityId) || selectedCities[0];
      setActiveCity(home);
    }
  }, [selectedCities, homeCityId, activeCity]);

  // Translate slider offset minutes to milliseconds
  const sliderTimeOffsetMs = useMemo(() => {
    return sliderOffsetMin * 60000;
  }, [sliderOffsetMin]);

  // Compute live current clock state relative to browser timezone
  const browserLocalTimeFormatted = useMemo(() => {
    const d = new Date(currentTime.getTime() + sliderTimeOffsetMs);
    return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  }, [currentTime, sliderTimeOffsetMs]);

  const browserLocalDateFormatted = useMemo(() => {
    const d = new Date(currentTime.getTime() + sliderTimeOffsetMs);
    return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }, [currentTime, sliderTimeOffsetMs]);

  // Generate dynamic atmospheric greeting based on target hour of home base timezone
  const spaceGreeting = useMemo(() => {
    const home = selectedCities.find(c => c.id === homeCityId) || selectedCities[0];
    if (!home) return "Welcome, Space Cadet";
    
    try {
      const homeLocal = new Date(currentTime.getTime() + sliderTimeOffsetMs);
      const targetStr = homeLocal.toLocaleTimeString("en-GB", {
        timeZone: home.timezone,
        hour: "numeric",
        hour12: false
      });
      const hour = parseInt(targetStr);
      if (hour >= 5 && hour < 12) return `Good Morning at ${home.name} Base 🌅`;
      if (hour >= 12 && hour < 17) return `Good Afternoon at ${home.name} Base ☀️`;
      if (hour >= 17 && hour < 21) return `Good Evening at ${home.name} Base 🌆`;
      return `Midnight Watch at ${home.name} Base 🌌`;
    } catch (e) {
      return "Greetings Navigator";
    }
  }, [selectedCities, homeCityId, currentTime, sliderTimeOffsetMs]);

  // Handle addition of a new city timezone
  const handleAddCity = (city: City) => {
    if (selectedCities.some(c => c.id === city.id)) return;
    const updated = [...selectedCities, city];
    setSelectedCities(updated);
    setSearchQuery("");
  };

  // Handle removal of city timezone
  const handleRemoveCity = (city: City) => {
    const updated = selectedCities.filter(c => c.id !== city.id);
    setSelectedCities(updated);
    if (activeCity?.id === city.id) {
      setActiveCity(updated[0] || null);
    }
  };

  // Typeahead filter list based on coordinates or query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    
    // Don't list already tracked cities
    return allAvailableCities.filter(c => 
      !selectedCities.some(sel => sel.id === c.id) &&
      (c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q) || c.timezone.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQuery, selectedCities]);

  // Clean slider reset back to exact synchronization
  const handleResetSlider = () => {
    setSliderOffsetMin(0);
  };

  // Handle meeting planners direct alignment callback
  const handleScrubFromMeetingPlanner = (offsetMs: number) => {
    // Translate milliseconds offset back to minutes
    const offsetMin = Math.round(offsetMs / 60000);
    setSliderOffsetMin(offsetMin);
  };

  const handleMakeHome = (city: City) => {
    setHomeCityId(city.id);
  };

  // Sort tracking cities elegantly
  const sortedCities = useMemo(() => {
    const list = [...selectedCities];
    if (sortBy === "name") {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "geo") {
      // Sort west-to-east based on longitude coordinate
      return list.sort((a, b) => a.lng - b.lng);
    }
    if (sortBy === "offset") {
      // Sort based on their current actual relative GMT/UTC minutes offset
      return list.sort((a, b) => {
        const offA = getUTCOffset(a.timezone).totalMinutes;
        const offB = getUTCOffset(b.timezone).totalMinutes;
        return offA - offB;
      });
    }
    return list;
  }, [selectedCities, sortBy, currentTime]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] flex flex-col font-sans select-none antialiased selection:bg-[#D4AF37]/20">
      {/* Top Ambient Light Header Banner */}
      <header className="sticky top-0 z-40 bg-[#0C0C0E]/90 border-b border-white/5 backdrop-blur-md px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.4)]"></div>
          <div>
            <h1 className="text-xs uppercase tracking-[0.4em] font-medium text-[#A1A1AA] font-sans flex items-center gap-3">
              Chronos Global Console
              <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[9px] font-mono tracking-widest text-[#D4AF37] px-2 py-0.5 rounded font-bold uppercase">
                OPERATIONAL
              </span>
            </h1>
            <p className="text-[10px] text-[#71717A] tracking-wider uppercase mt-1">
              High-Precision Timezone Coordinates, Meeting Alignment & AI Travel Companion
            </p>
          </div>
        </div>

        {/* Global Live Clock indicator in Header */}
        <div className="flex items-center gap-5 bg-[#09090B]/80 border border-white/5 rounded-xl px-5 py-2">
          <div className="text-right">
            <span className="text-[10px] text-[#71717A] block font-mono font-bold leading-none uppercase tracking-widest">
              LOCAL NODE REF
            </span>
            <span className="text-[#A1A1AA] font-mono text-[11px] font-medium leading-relaxed mt-1 block uppercase">
              {browserLocalDateFormatted}
            </span>
          </div>
          <div className="w-px h-6 bg-white/5" />
          <div className="text-[#D4AF37] font-mono text-xs font-bold tracking-widest uppercase">
            {browserLocalTimeFormatted}
          </div>
        </div>
      </header>

      {/* Main Core Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        
        {/* Atmosphere Greetings Widget & Search Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Welcome Dashboard greetings banner */}
          <div className="lg:col-span-4 rounded-xl bg-[#0C0C0E]/50 border border-white/5 p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-[60px] pointer-events-none" />
            
            <div>
              <span className="text-[9px] font-bold text-[#D4AF37] font-mono tracking-[0.3em] block uppercase mb-2">
                Primary Node State
              </span>
              <h2 className="text-white font-serif text-3xl tracking-tight leading-snug">
                {spaceGreeting}
              </h2>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-[11px] text-[#71717A] tracking-wide uppercase font-mono">
              Tracking <span className="text-[#FAFAFA] font-bold">{selectedCities.length} Core Stations</span> globally
            </div>
          </div>

          {/* Time scrubber controller and addition bar */}
          <div className="lg:col-span-8 rounded-xl bg-[#0C0C0E]/50 border border-white/5 p-6 flex flex-col justify-between shadow-2xl relative">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Add city search area */}
              <div className="relative w-full md:w-80">
                <div className="flex items-center gap-3 bg-[#09090B]/90 border border-white/5 rounded-xl px-4 py-2.5 w-full">
                  <Search className="w-4 h-4 text-[#71717A]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search international station (e.g. Rome)..."
                    className="bg-transparent border-none text-xs text-[#FAFAFA] outline-none w-full placeholder-[#52525B] font-mono tracking-wide"
                  />
                </div>

                {/* Search Suggestion popover box */}
                {searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#0C0C0E] border border-white/5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] overflow-hidden z-50">
                    {searchResults.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => handleAddCity(c)}
                        className="w-full text-left p-3.5 flex items-center justify-between hover:bg-white/[0.04] transition-colors border-b border-white/5 last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl select-none">{c.flag}</span>
                          <div>
                            <span className="font-serif font-medium text-[#FAFAFA] text-xs block">{c.name}</span>
                            <span className="text-[10px] text-[#71717A] tracking-wider uppercase block">{c.country}</span>
                          </div>
                        </div>

                        <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest bg-[#D4AF37]/10 px-2.5 py-1 rounded font-bold uppercase">
                          {getUTCOffset(c.timezone).formatted}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Slider Scrub actions reset */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right text-[10px] tracking-wider font-mono pr-2">
                  <span className="text-[#71717A] block">
                    HORIZON SHIFT EFFECT
                  </span>
                  <span className="font-bold text-[#D4AF37] uppercase">
                    {sliderOffsetMin === 0 
                      ? "Synchronous Realtime" 
                      : `${sliderOffsetMin > 0 ? "+" : "-"}${Math.floor(Math.abs(sliderOffsetMin) / 60)}h ${Math.abs(sliderOffsetMin) % 60}m shift`
                    }
                  </span>
                </div>
                
                <button
                  onClick={handleResetSlider}
                  disabled={sliderOffsetMin === 0}
                  className="p-2.5 bg-[#09090B] border border-white/5 hover:border-[#D4AF37]/50 disabled:opacity-30 rounded-lg text-[#71717A] hover:text-white transition-all cursor-pointer"
                  title="Align to Real-Time Synchronicity"
                >
                  <RotateCcw className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            {/* Time scrubbing slider */}
            <div className="mt-5 space-y-2">
              <input
                type="range"
                min="-1440" // 24 hours back
                max="1440"  // 24 hours forward
                value={sliderOffsetMin}
                onChange={(e) => setSliderOffsetMin(parseInt(e.target.value))}
                className="w-full accent-[#D4AF37] h-1.5 bg-[#09090B] border border-white/5 rounded-lg cursor-pointer transition-all focus:outline-none"
              />
              <div className="flex items-center justify-between text-[9px] font-mono tracking-widest font-bold text-[#71717A] uppercase">
                <span>-24 Hours Back</span>
                <span className="text-[#D4AF37]/80">Active Time Scrub Dial</span>
                <span>+24 Hours Beyond</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Category Tabs Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-2 overflow-x-auto scrollbar-none">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab("clocks")}
              className={`px-4.5 py-3 rounded-xl font-serif font-medium text-xs tracking-wider transition-all cursor-pointer flex items-center gap-2.5 outline-none border
                ${activeTab === "clocks" 
                  ? "bg-white/5 border-[#D4AF37]/40 text-white" 
                  : "text-[#71717A] border-transparent hover:text-white hover:bg-white/[0.02]"
                }
              `}
            >
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>Chrono View & Orbit map</span>
            </button>
            
            <button
              onClick={() => setActiveTab("planner")}
              className={`px-4.5 py-3 rounded-xl font-serif font-medium text-xs tracking-wider transition-all cursor-pointer flex items-center gap-2.5 outline-none border
                ${activeTab === "planner" 
                  ? "bg-white/5 border-[#D4AF37]/40 text-white" 
                  : "text-[#71717A] border-transparent hover:text-white hover:bg-white/[0.02]"
                }
              `}
            >
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              <span>Shift Overlap Optimizer</span>
            </button>
            
            <button
              onClick={() => setActiveTab("ai")}
              className={`px-4.5 py-3 rounded-xl font-serif font-medium text-xs tracking-wider transition-all cursor-pointer flex items-center gap-2.5 outline-none border
                ${activeTab === "ai" 
                  ? "bg-white/5 border-[#D4AF37]/40 text-white" 
                  : "text-[#71717A] border-transparent hover:text-white hover:bg-white/[0.02]"
                }
              `}
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Gemini Jet Lag Advisory</span>
            </button>

            <button
              onClick={() => setActiveTab("alarms")}
              className={`px-4.5 py-3 rounded-xl font-serif font-medium text-xs tracking-wider transition-all cursor-pointer flex items-center gap-2.5 outline-none border
                ${activeTab === "alarms" 
                  ? "bg-white/5 border-[#D4AF37]/40 text-white" 
                  : "text-[#71717A] border-transparent hover:text-white hover:bg-white/[0.02]"
                }
              `}
            >
              <BellRing className="w-4 h-4 text-[#D4AF37]" />
              <span>Active Target Alarms</span>
            </button>
          </div>

          {/* Sort selection under Clocks View */}
          {activeTab === "clocks" && (
            <div className="flex items-center gap-3 bg-[#0C0C0E] border border-white/5 rounded-xl px-4 py-1.5 font-mono text-[10px] select-none text-[#71717A] tracking-wider uppercase shrink-0">
              <Settings2 className="w-3.5 h-3.5 text-[#52525B]" />
              <button 
                onClick={() => setSortBy("offset")} 
                className={`hover:text-white transition-colors cursor-pointer ${sortBy === "offset" ? "text-[#D4AF37] font-semibold" : ""}`}
              >
                Offset
              </button>
              <span className="text-white/10">|</span>
              <button 
                onClick={() => setSortBy("name")} 
                className={`hover:text-white transition-colors cursor-pointer ${sortBy === "name" ? "text-[#D4AF37] font-semibold" : ""}`}
              >
                A-Z Name
              </button>
              <span className="text-white/10">|</span>
              <button 
                onClick={() => setSortBy("geo")} 
                className={`hover:text-white transition-colors cursor-pointer ${sortBy === "geo" ? "text-[#D4AF37] font-semibold" : ""}`}
              >
                Longitude
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Inner views switching area */}
        <div className="space-y-6">
          {activeTab === "clocks" && (
            <>
              {/* Earth Rotator & Sun shadow Tracker */}
              <WorldClockMap
                selectedCities={selectedCities}
                activeCity={activeCity}
                onSelectCity={setActiveCity}
                sliderTimeOffsetMs={sliderTimeOffsetMs}
              />

              {/* Dynamic Responsive Grid of City Clocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sortedCities.map((city) => (
                  <CityClockCard
                    key={city.id}
                    city={city}
                    isHome={city.id === homeCityId}
                    onMakeHome={handleMakeHome}
                    onRemove={handleRemoveCity}
                    sliderTimeOffsetMs={sliderTimeOffsetMs}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === "planner" && (
            <MeetingPlanner
              selectedCities={selectedCities}
              onScrubOffset={handleScrubFromMeetingPlanner}
              sliderTimeOffsetMs={sliderTimeOffsetMs}
              currentTime={currentTime}
            />
          )}

          {activeTab === "ai" && (
            <GeminiCompanion
              selectedCities={selectedCities.map(c => c.name)}
            />
          )}

          {activeTab === "alarms" && (
            <AlarmManager
              selectedCities={selectedCities}
            />
          )}
        </div>
      </main>

      {/* Footer credits and copyright */}
      <footer className="mt-12 py-8 border-t border-white/5 bg-[#0C0C0E] text-[10px] tracking-widest text-[#52525B] uppercase font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Chronos Precision Systems. Greenwich Meridian Prime reference standard.</p>
          <div className="flex items-center gap-3">
            <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>NTP Protocol Standard Sync Version 4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
