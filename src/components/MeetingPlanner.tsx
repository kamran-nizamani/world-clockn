import React, { useMemo } from "react";
import { City } from "../types";
import { getUTCOffset } from "../data/cities";
import { Calendar, Users, CheckCircle, Info } from "lucide-react";

interface MeetingPlannerProps {
  selectedCities: City[];
  onScrubOffset: (offsetMs: number) => void;
  sliderTimeOffsetMs: number;
}

export default function MeetingPlanner({
  selectedCities,
  onScrubOffset,
  sliderTimeOffsetMs
}: MeetingPlannerProps) {
  // Generate hours array (0 to 23)
  const hoursRange = Array.from({ length: 24 }, (_, i) => i);

  // Base starting date (current local day)
  const baseTime = useMemo(() => {
    return new Date();
  }, []);

  // Compute what category an hour falls into locally
  const getHourCategory = (localHour: number): "work" | "fair" | "sleep" => {
    if (localHour >= 9 && localHour < 18) return "work"; // 9 AM - 6 PM
    if (localHour >= 7 && localHour < 9) return "fair";  // Early birds
    if (localHour >= 18 && localHour < 22) return "fair"; // Night owls
    return "sleep"; // Sleeping slots
  };

  // Helper to parse time and categorise for a given UTC reference offset
  // Let's compute grid cells for each city at each offset hour (relative to current user's local day or a neutral timeline)
  const gridData = useMemo(() => {
    // We want the columns to represent the 24 hours of the current day in the FIRST selected city (or the browser local time).
    // Let's align columns to the 24 hours of the *local relative time* or the *Prime Meridian (GMT)* to keep a clean reference.
    // Standard alignment: Column represents UTC hours 0-23 or Local Browser hours 0-23.
    // Let's align to the browser's local time (0 to 23 of today).
    
    return selectedCities.map((city) => {
      const cityHours = hoursRange.map((localH) => {
        // Create date object for today at 'localH' hours in browser local timezone
        const d = new Date(baseTime.getFullYear(), baseTime.getMonth(), baseTime.getDate(), localH, 0, 0);
        
        // Convert to target time string
        const targetStr = d.toLocaleTimeString("en-GB", {
          timeZone: city.timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: false
        });
        
        // Get target date day transition
        const localDayFormatter = new Intl.DateTimeFormat("en-US", {
          timeZone: city.timezone,
          day: "numeric"
        });
        const currentTargetDay = parseInt(localDayFormatter.format(d));
        const localCurrentDay = baseTime.getDate(); // Simplistic comparison
        
        const targetHour = parseInt(targetStr.split(":")[0]);
        const cat = getHourCategory(targetHour);
        
        // Compute offset required to transition main app slider to this specific column hour
        // sliderTimeOffsetMs is diff in time between target 'd' relative to current actual exact instant
        const targetMs = d.getTime() - baseTime.getTime();

        let dayOffset = "Today";
        if (currentTargetDay > localCurrentDay) {
          dayOffset = "+1d";
        } else if (currentTargetDay < localCurrentDay) {
          dayOffset = "-1d";
        }

        return {
          absoluteHour: targetHour,
          formattedTime: targetStr,
          category: cat,
          targetMs,
          dayOffset
        };
      });

      return {
        city,
        hours: cityHours
      };
    });
  }, [selectedCities, baseTime, hoursRange]);

  // Find optimal overlap hours (where all selected cities have work or fair categories)
  const goldenHours = useMemo(() => {
    if (selectedCities.length === 0) return [];
    
    const overlapScores = hoursRange.map((colIndex) => {
      let workCount = 0;
      let sleepCount = 0;
      let fairCount = 0;

      gridData.forEach((row) => {
        const cell = row.hours[colIndex];
        if (cell.category === "work") workCount++;
        if (cell.category === "fair") fairCount++;
        if (cell.category === "sleep") sleepCount++;
      });

      // Score can be: Total score where work=2, fair=1, sleep=-5
      const score = workCount * 2 + fairCount * 1 - sleepCount * 10;
      const isPerfect = workCount === selectedCities.length;
      const isViable = sleepCount === 0; // Nobody is sleeping

      return {
        localHourColumn: colIndex,
        isPerfect,
        isViable,
        score
      };
    });

    return overlapScores;
  }, [gridData, hoursRange, selectedCities.length]);

  return (
    <div className="w-full rounded-xl bg-[#0C0C0E]/50 p-6 border border-white/5 shadow-2xl backdrop-blur-md">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-sm font-serif uppercase tracking-widest text-[#FAFAFA] flex items-center gap-3">
            <Users className="w-4 h-4 text-[#D4AF37]" />
            Chronological Shift & Overlap Optimizer
          </h2>
          <p className="text-[10px] text-[#71717A] uppercase tracking-wider mt-1 font-mono">
            Identify timezone synchronization gaps. Click on any cell relative to local time columns to schedule.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono uppercase tracking-wider">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/10 border border-emerald-500/30" />
            <span className="text-emerald-500 font-bold">Work (9-18h)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30" />
            <span className="text-[#D4AF37] font-bold">Alternative (7-9h / 18-22h)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#09090B] border border-white/5" />
            <span className="text-[#52525B]">Sleep / Conflict</span>
          </div>
        </div>
      </div>

      {selectedCities.length === 0 ? (
        <div className="py-12 text-center text-[#71717A] border border-dashed border-white/5 rounded-xl bg-[#09090B]/40">
          <Info className="w-6 h-6 text-[#52525B] mx-auto mb-3" />
          <p className="text-xs font-serif tracking-wide uppercase">No International Stations Tracked</p>
          <p className="text-[11px] text-[#52525B] font-mono mt-1">Please add at least one city in Watch Tower view to generate overlap matrices.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Overlap Matrix Horizontal Container */}
          <div className="overflow-x-auto pb-2 scrollbar-none">
            <div className="min-w-[800px] space-y-[2px]">
              {/* Columns Header (Hours reference) */}
              <div className="flex items-center h-10 border-b border-white/5 pb-2.5">
                <div className="w-43 flex-shrink-0 text-[10px] font-serif uppercase tracking-widest text-[#71717A] pl-3">
                  STATION (UTC REF)
                </div>
                <div className="flex-1 grid grid-cols-24 gap-px">
                  {hoursRange.map((h) => (
                    <div
                      key={h}
                      className="text-center font-mono text-[10px] font-bold text-[#A1A1AA] flex flex-col items-center justify-center"
                    >
                      <span className="block">{String(h).padStart(2, '0')}</span>
                      <span className="text-[8px] text-[#52525B] font-medium block leading-none mt-0.5">
                        {h === 12 ? 'PM' : h === 0 ? 'AM' : 'h'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Rows */}
              {gridData.map((row) => {
                const clockOffsetInfo = getUTCOffset(row.city.timezone);
                
                return (
                  <div key={row.city.id} className="flex items-center h-11 bg-[#09090B]/40 hover:bg-white/[0.02] rounded-lg group/row transition-colors">
                    {/* City Info Label */}
                    <div className="w-43 flex-shrink-0 flex items-center gap-2 pl-3">
                      <span className="text-sm select-none">{row.city.flag}</span>
                      <div className="truncate pr-1">
                        <span className="font-serif font-medium text-[#FAFAFA] text-xs truncate block group-hover/row:text-[#D4AF37] transition-colors">
                          {row.city.name}
                        </span>
                        <span className="text-[9px] text-[#71717A] font-mono tracking-tighter block leading-none">
                          {clockOffsetInfo.formatted}
                        </span>
                      </div>
                    </div>

                    {/* Hourly Blocks */}
                    <div className="flex-1 grid grid-cols-24 gap-px h-full py-0.5">
                      {row.hours.map((cell, idx) => {
                        let cellBg = "bg-[#09090B]/80 border-white/5 text-[#52525B]";
                        if (cell.category === "work") {
                          cellBg = "bg-emerald-500/10 border-emerald-500/25 text-emerald-400";
                        } else if (cell.category === "fair") {
                          cellBg = "bg-[#D4AF37]/10 border-[#D4AF37]/25 text-[#D4AF37]";
                        }
                        
                        // Check if current cell hour matches this city's current active display hour
                        const nowInCity = new Date(baseTime.getTime() + sliderTimeOffsetMs);
                        const cityHourNow = parseInt(nowInCity.toLocaleTimeString("en-GB", {
                          timeZone: row.city.timezone,
                          hour: "numeric",
                          hour12: false
                        }));
                        const isCurrentCityHour = cell.absoluteHour === cityHourNow;

                        return (
                          <button
                            key={idx}
                            onClick={() => onScrubOffset(cell.targetMs)}
                            className={`flex flex-col items-center justify-center text-[10px] font-mono rounded border transition-all duration-150 cursor-pointer h-full relative group/cell
                              ${cellBg}
                              ${isCurrentCityHour ? "ring-2 ring-[#D4AF37] z-10 font-bold scale-[1.03]" : "hover:brightness-125 hover:scale-105"}
                            `}
                          >
                            <span>{cell.absoluteHour}</span>
                            {cell.dayOffset !== "Today" && (
                              <span className="text-[7px] text-[#A1A1AA] leading-none -mt-0.5 font-sans font-bold">{cell.dayOffset}</span>
                            )}

                            {/* Hover detailed popover */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-[#0C0C0E] border border-white/5 text-[#FAFAFA] rounded-md p-2.5 text-[9px] font-sans pointer-events-none opacity-0 group-hover/cell:opacity-100 transition-opacity duration-150 shadow-2xl whitespace-nowrap z-50 mb-1 leading-normal">
                              <span className="font-serif font-medium block border-b border-white/5 pb-1 mb-1">{row.city.name} Hour</span>
                              <span className="block text-[#A1A1AA]">Local Station Time: <span className="text-[#D4AF37] font-mono font-bold">{cell.formattedTime}</span></span>
                              <span className="text-[#71717A] block font-mono">Corresponds to Browser Column {idx}:00</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Overlap Summary indicator row */}
              <div className="flex items-center h-8 bg-white/[0.01] rounded-lg mt-1 pt-1.5">
                <div className="w-43 flex-shrink-0 text-[10px] font-serif uppercase tracking-widest text-[#71717A] pl-3">
                  OVERLAP INTEGRITY
                </div>
                <div className="flex-1 grid grid-cols-24 gap-px h-full">
                  {goldenHours.map((col, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-center rounded border text-[10px] font-mono h-full
                        ${col.isPerfect
                          ? "bg-[#D4AF37]/20 border-[#D4AF37]/30 text-[#D4AF37] font-bold animate-pulse"
                          : col.isViable
                          ? "bg-emerald-500/15 border-emerald-500/20 text-emerald-400"
                          : "bg-transparent border-transparent text-[#52525B]"
                        }
                      `}
                      title={col.isPerfect ? "Golden Hour Perfect Shift Overlap!" : col.isViable ? "Viable Call Hour" : "Sleep Conflict"}
                    >
                      {col.isPerfect ? "★" : col.isViable ? "✓" : ""}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actionable golden hours list */}
          <div className="mt-4 flex flex-wrap gap-2.5 items-center justify-between text-xs p-4 rounded-xl bg-[#09090B]/40 border border-white/5">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-[#A1A1AA] uppercase font-mono tracking-wider text-[10px]">
                Found <strong className="text-white font-bold font-sans text-xs">{goldenHours.filter(g => g.isPerfect).length} ideal overlap slots</strong> across all {selectedCities.length} active stations.
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#71717A] uppercase tracking-wider font-mono">
                Action: Click stellar hours marked with <span className="text-[#D4AF37] font-bold">★</span> to auto-schedule.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
