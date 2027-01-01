import React, { useMemo } from "react";
import { City } from "../types";
import { getUTCOffset } from "../data/cities";
import { browserDayStart, browserDaySlots, citySlot, slotContains, previewOffset } from "../lib/meeting-time.mjs";
import { Calendar, Users, CheckCircle, Info } from "lucide-react";

interface MeetingPlannerProps {
  selectedCities: City[];
  onScrubOffset: (offsetMs: number) => void;
  sliderTimeOffsetMs: number;
  currentTime: Date;
}

export default function MeetingPlanner({
  selectedCities,
  onScrubOffset,
  sliderTimeOffsetMs,
  currentTime
}: MeetingPlannerProps) {
  const dayStart = browserDayStart(currentTime);
  const slots = useMemo(() => browserDaySlots(new Date(dayStart)), [dayStart]);
  const columns = { gridTemplateColumns: `repeat(${slots.length}, minmax(0, 1fr))` };
  const displayedInstant = currentTime.getTime() + sliderTimeOffsetMs;
  const gridData = useMemo(() => selectedCities.map(city => ({
    city,
    hours: slots.map(slot => citySlot(slot, city.timezone, new Date(dayStart)))
  })), [selectedCities, slots, dayStart]);

  // Find optimal overlap hours (where all selected cities have work or fair categories)
  const goldenHours = useMemo(() => {
    if (selectedCities.length === 0) return [];
    
    const overlapScores = slots.map((_slot, colIndex) => {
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
  }, [gridData, slots, selectedCities.length]);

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
            Compare actual hourly instants in your browser calendar day. Click a cell to preview that instant (within the 24-hour dial).
          </p>
          <p data-planner-day className="text-[10px] text-[#A1A1AA] mt-1">
            Browser day: {new Date(dayStart).toLocaleDateString("en-GB", {year:"numeric",month:"long",day:"numeric"})} · {slots.length} slots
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
            <div className="space-y-[2px]" style={{minWidth: Math.max(800, 172 + slots.length * 54)}}>
              {/* Columns Header (Hours reference) */}
              <div className="flex items-center h-10 border-b border-white/5 pb-2.5">
                <div className="w-43 flex-shrink-0 text-[10px] font-serif uppercase tracking-widest text-[#71717A] pl-3">
                  STATION (CURRENT UTC)
                </div>
                <div className="flex-1 grid gap-px" style={columns}>
                  {slots.map(slot => (
                    <div
                      key={slot.start}
                      className="text-center font-mono text-[10px] font-bold text-[#A1A1AA] flex flex-col items-center justify-center"
                    >
                      <span className="block">{slot.label}</span>
                      <span className="text-[8px] text-[#A1A1AA] font-medium block leading-none mt-0.5">{slot.offset}</span>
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
                    <div className="flex-1 grid gap-px h-full py-0.5" style={columns}>
                      {row.hours.map((cell, idx) => {
                        let cellBg = "bg-[#09090B]/80 border-white/5 text-[#52525B]";
                        if (cell.category === "work") {
                          cellBg = "bg-emerald-500/10 border-emerald-500/25 text-emerald-400";
                        } else if (cell.category === "fair") {
                          cellBg = "bg-[#D4AF37]/10 border-[#D4AF37]/25 text-[#D4AF37]";
                        }
                        
                        const slot = slots[idx];
                        const isCurrentCityHour = slotContains(slot, displayedInstant);
                        const unavailable = previewOffset(slot, currentTime) === null;

                        return (
                          <button
                            key={slot.start}
                            disabled={unavailable}
                            aria-label={`${row.city.name} ${cell.formattedTime} ${cell.dayOffset}; browser ${slot.label} ${slot.offset}${unavailable ? " (outside preview range)" : ""}`}
                            onClick={() => {
                              const offset = previewOffset(slot, new Date());
                              if(offset !== null) onScrubOffset(offset);
                            }}
                            className={`flex flex-col items-center justify-center text-[10px] font-mono rounded border transition-all duration-150 cursor-pointer h-full relative group/cell
                              ${cellBg} disabled:opacity-40 disabled:cursor-not-allowed
                              ${isCurrentCityHour ? "ring-2 ring-[#D4AF37] z-10 font-bold scale-[1.03]" : "hover:brightness-125 hover:scale-105"}
                            `}
                          >
                            <span>{cell.formattedTime}</span>
                            {cell.dayOffset !== "Today" && (
                              <span className="text-[7px] text-[#A1A1AA] leading-none -mt-0.5 font-sans font-bold">{cell.dayOffset}</span>
                            )}

                            {/* Hover detailed popover */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-[#0C0C0E] border border-white/5 text-[#FAFAFA] rounded-md p-2.5 text-[9px] font-sans pointer-events-none opacity-0 group-hover/cell:opacity-100 transition-opacity duration-150 shadow-2xl whitespace-nowrap z-50 mb-1 leading-normal">
                              <span className="font-serif font-medium block border-b border-white/5 pb-1 mb-1">{row.city.name} Hour</span>
                              <span className="block text-[#A1A1AA]">Local Station Time: <span className="text-[#D4AF37] font-mono font-bold">{cell.formattedTime}</span></span>
                              <span className="text-[#71717A] block font-mono">Browser time: {slot.label} {slot.offset}</span>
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
                <div className="flex-1 grid gap-px h-full" style={columns}>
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
                Action: Preview slots marked with <span className="text-[#D4AF37] font-bold">★</span> by clicking a city cell.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
