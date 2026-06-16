import React, { useState, useEffect, useMemo } from "react";
import { City, CountdownEvent, Alarms } from "../types";
import { Clock, Plus, Trash2, Bell, AlertTriangle, Play, HelpCircle } from "lucide-react";

interface AlarmManagerProps {
  selectedCities: City[];
}

export default function AlarmManager({ selectedCities }: AlarmManagerProps) {
  const [alarms, setAlarms] = useState<Alarms[]>(() => {
    const saved = localStorage.getItem("world_clock_alarms");
    return saved ? JSON.parse(saved) : [
      { id: "1", cityId: "3", label: "Tokyo Standup sync", time: "10:00", isActive: true }
    ];
  });

  const [countdowns, setCountdowns] = useState<CountdownEvent[]>(() => {
    const saved = localStorage.getItem("world_clock_countdowns");
    if (saved) return JSON.parse(saved);
    
    // Default helpful countdown
    // Set 2 days from now in London
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 2);
    defaultDate.setHours(17, 0, 0, 0);

    return [
      {
        id: "c1",
        cityId: "1",
        label: "London Product Launch Event",
        targetDate: defaultDate.toISOString(),
        isActive: true
      }
    ];
  });

  // Form states
  const [newAlarmTime, setNewAlarmTime] = useState("");
  const [newAlarmLabel, setNewAlarmLabel] = useState("");
  const [newAlarmCity, setNewAlarmCity] = useState("");

  const [newCountLabel, setNewCountLabel] = useState("");
  const [newCountDate, setNewCountDate] = useState("");
  const [newCountTime, setNewCountTime] = useState("");
  const [newCountCity, setNewCountCity] = useState("");

  // Ticking state for active countdown countdown updates
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem("world_clock_alarms", JSON.stringify(alarms));
  }, [alarms]);

  useEffect(() => {
    localStorage.setItem("world_clock_countdowns", JSON.stringify(countdowns));
  }, [countdowns]);

  const handleCreateAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlarmTime || !newAlarmCity) return;

    const alarm: Alarms = {
      id: String(Date.now()),
      cityId: newAlarmCity,
      label: newAlarmLabel.trim() || "Work sync",
      time: newAlarmTime,
      isActive: true
    };

    setAlarms((prev) => [...prev, alarm]);
    setNewAlarmTime("");
    setNewAlarmLabel("");
  };

  const handleCreateCountdown = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCountDate || !newCountTime || !newCountCity) return;

    // Combine date and time
    const targetISO = new Date(`${newCountDate}T${newCountTime}`).toISOString();

    const count: CountdownEvent = {
      id: String(Date.now()),
      cityId: newCountCity,
      label: newCountLabel.trim() || "Milestone Milestone",
      targetDate: targetISO,
      isActive: true
    };

    setCountdowns((prev) => [...prev, count]);
    setNewCountLabel("");
    setNewCountDate("");
    setNewCountTime("");
  };

  const toggleAlarm = (id: string) => {
    setAlarms((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a))
    );
  };

  const removeAlarm = (id: string) => {
    setAlarms((prev) => prev.filter((a) => a.id !== id));
  };

  const removeCountdown = (id: string) => {
    setCountdowns((prev) => prev.filter((c) => c.id !== id));
  };

  // Safe city name lookups
  const cityMap = useMemo(() => {
    const map: Record<string, City> = {};
    selectedCities.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, [selectedCities]);

  // Calculate live countdown clock text for each countdown event
  const calculatedCountdowns = useMemo(() => {
    return countdowns.map((c) => {
      const city = cityMap[c.cityId];
      if (!city) {
        return { ...c, timeString: "Configuration pending...", isPast: false };
      }

      // Convert target date into milliseconds
      // Convert current computer timestamp to milliseconds
      const targetTimeMs = new Date(c.targetDate).getTime();
      const currentMs = Date.now();
      const diffMs = targetTimeMs - currentMs;

      if (diffMs <= 0) {
        return {
          ...c,
          cityName: city.name,
          flag: city.flag,
          timeString: "⌛ Milestone Reached",
          isPast: true
        };
      }

      // Format ticking hours, seconds, minutes
      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      const parts = [
        days > 0 ? `${days}d` : "",
        `${String(hours).padStart(2, "0")}h`,
        `${String(minutes).padStart(2, "0")}m`,
        `${String(seconds).padStart(2, "0")}s`
      ].filter(Boolean);

      return {
        ...c,
        cityName: city.name,
        flag: city.flag,
        timeString: parts.join(" "),
        isPast: false
      };
    });
  }, [countdowns, cityMap, tick]);

  return (
    <div className="w-full gap-6 grid grid-cols-1 lg:grid-cols-2">
      {/* Timezone Countdowns Block */}
      <div className="rounded-xl bg-[#0C0C0E]/50 p-6 border border-white/5 shadow-2xl backdrop-blur-md flex flex-col justify-between">
        <div>
          <h2 className="text-sm font-serif uppercase tracking-widest text-[#FAFAFA] flex items-center gap-3 mb-1.5">
            <Clock className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            Active World Milestone Countdowns
          </h2>
          <p className="text-[10px] text-[#71717A] uppercase tracking-wider mb-5 font-mono">
            Monitor countdown timers relative to exact international calendar milestones.
          </p>

          {/* Active Countdowns List */}
          <div className="space-y-3.5 max-h-[220px] overflow-y-auto scrollbar-none pr-1">
            {calculatedCountdowns.length === 0 ? (
              <div className="py-10 text-center text-[10px] text-[#71717A] uppercase tracking-wider font-mono border border-dashed border-white/5 rounded-xl bg-[#09090B]/40">
                No count-clocks set. Launch one using the layout below.
              </div>
            ) : (
              calculatedCountdowns.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-xl bg-[#09090B]/40 border border-white/5 flex items-center justify-between"
                >
                  <div className="min-w-0 pr-2">
                    <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[9px] font-bold text-[#D4AF37] px-2 py-0.5 rounded tracking-widest uppercase font-mono block w-fit mb-1.5">
                      {c.flag} {c.cityName} Local
                    </span>
                    <h3 className="text-white text-xs font-serif font-medium tracking-wide truncate leading-tight">
                      {c.label}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span
                      className={`font-mono text-xs tracking-widest font-bold uppercase
                        ${c.isPast ? "text-[#52525B] italic" : "text-[#D4AF37]"}
                      `}
                    >
                      {c.timeString}
                    </span>
                    <button
                      onClick={() => removeCountdown(c.id)}
                      className="p-1 px-1.5 text-[10px] bg-[#0C0C0E] border border-white/5 hover:text-rose-400 hover:border-rose-500/40 text-[#71717A] rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Create Countdown Form */}
        <form onSubmit={handleCreateCountdown} className="mt-5 pt-5 border-t border-white/5 space-y-3">
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#A1A1AA]">New Countdown Event</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              placeholder="e.g. London App Deployment"
              value={newCountLabel}
              onChange={(e) => setNewCountLabel(e.target.value)}
              className="bg-[#09090B] border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#D4AF37]/50"
            />
            
            <select
              required
              value={newCountCity}
              onChange={(e) => setNewCountCity(e.target.value)}
              className="bg-[#09090B] border border-white/10 px-2 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 font-mono"
            >
              <option value="">Select Target Location</option>
              {selectedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <input
              type="date"
              required
              value={newCountDate}
              onChange={(e) => setNewCountDate(e.target.value)}
              className="flex-1 bg-[#09090B]/80 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white focus:outline-none font-mono"
            />
            <input
              type="time"
              required
              value={newCountTime}
              onChange={(e) => setNewCountTime(e.target.value)}
              className="flex-1 bg-[#09090B]/80 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white focus:outline-none font-mono"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#D4AF37] text-[#09090B] rounded-lg text-[10px] font-serif uppercase tracking-widest font-bold hover:bg-[#C5A028] transition-colors cursor-pointer"
            >
              Set Clock
            </button>
          </div>
        </form>
      </div>

      {/* Local Clock Alarms Sync Block */}
      <div className="rounded-xl bg-[#0C0C0E]/50 p-6 border border-white/5 shadow-2xl backdrop-blur-md flex flex-col justify-between">
        <div>
          <h2 className="text-sm font-serif uppercase tracking-widest text-[#FAFAFA] flex items-center gap-3 mb-1.5">
            <Bell className="w-4 h-4 text-[#D4AF37]" />
            Timezone-Aware Visual Guidelines
          </h2>
          <p className="text-[10px] text-[#71717A] uppercase tracking-wider mb-5 font-mono">
            Set local visual alert guidelines to match specific target hours for remote teams.
          </p>

          {/* Regular Alarms List */}
          <div className="space-y-3 max-h-[220px] overflow-y-auto scrollbar-none pr-1">
            {alarms.length === 0 ? (
              <div className="py-10 text-center text-[10px] text-[#71717A] uppercase tracking-wider font-mono border border-dashed border-white/5 rounded-xl bg-[#09090B]/40">
                No active guidelines set yet. Create one below.
              </div>
            ) : (
              alarms.map((a) => {
                const targetCity = cityMap[a.cityId];
                return (
                  <div
                    key={a.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all
                      ${a.isActive 
                        ? "bg-[#09090B]/40 border-white/5" 
                        : "bg-[#09090B]/10 border-white/5 opacity-40"
                      }
                    `}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-serif font-medium text-white">{a.label}</span>
                        {targetCity && (
                          <span className="text-[9px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-1.5 py-0.5 rounded border border-[#D4AF37]/20">
                            {targetCity.flag} {targetCity.name}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[#71717A] flex items-center gap-1.5 mt-1 font-mono uppercase tracking-wider">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${a.isActive ? "bg-[#D4AF37]" : "bg-white/20"}`} />
                          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${a.isActive ? "bg-[#D4AF37]" : "bg-white/20"}`} />
                        </span>
                        {a.isActive ? "Guideline Active" : "Disabled Guideline"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs font-bold text-[#D4AF37] tracking-wider">
                        {a.time}
                      </span>
                      
                      <button
                        onClick={() => toggleAlarm(a.id)}
                        className={`px-2 py-1 rounded text-[9px] font-mono uppercase font-bold transition-all cursor-pointer
                          ${a.isActive 
                            ? "bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37]/25" 
                            : "bg-[#09090B] border border-white/10 text-[#71717A] hover:text-white"
                          }
                        `}
                      >
                        {a.isActive ? "Mute" : "Wake"}
                      </button>

                      <button
                        onClick={() => removeAlarm(a.id)}
                        className="p-1 text-[#71717A] hover:text-rose-400 rounded transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Create Alarm Form */}
        <form onSubmit={handleCreateAlarm} className="mt-5 pt-5 border-t border-white/5 space-y-3">
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#A1A1AA]">Set Core Call Slot Guideline</h4>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              placeholder="e.g. Daily Standup sync"
              value={newAlarmLabel}
              onChange={(e) => setNewAlarmLabel(e.target.value)}
              className="flex-1 min-w-[140px] bg-[#09090B] border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#D4AF37]/50"
            />
            
            <select
              required
              value={newAlarmCity}
              onChange={(e) => setNewAlarmCity(e.target.value)}
              className="bg-[#09090B] border border-white/10 px-2.5 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 font-mono"
            >
              <option value="">Reference Location</option>
              {selectedCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>

            <input
              type="time"
              required
              value={newAlarmTime}
              onChange={(e) => setNewAlarmTime(e.target.value)}
              className="bg-[#09090B] border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white focus:outline-none font-mono"
            />
            
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#D4AF37] text-[#09090B] font-serif uppercase tracking-widest font-bold rounded-lg text-[10px] hover:bg-[#C5A028] transition-colors cursor-pointer"
            >
              Add Spot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
