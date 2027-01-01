// A browser calendar day can have 23, 24, 25, or fractional hours.
// Walk actual instants, not nominal wall-clock numbers.
export const HOUR = 3600000;
export const PREVIEW_LIMIT_MS = 24 * HOUR;

function clockLabel(date) {
  return new Intl.DateTimeFormat("en-GB", {hour:"2-digit", minute:"2-digit", hourCycle:"h23"}).format(date);
}

function offsetLabel(date) {
  const minutes = -date.getTimezoneOffset();
  return "UTC" + (minutes < 0 ? "-" : "+") +
    String(Math.floor(Math.abs(minutes)/60)).padStart(2,"0") + ":" +
    String(Math.abs(minutes)%60).padStart(2,"0");
}

export function browserDayStart(now) {
  return new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
}

export function browserDaySlots(now) {
  const day = new Date(browserDayStart(now));
  const end = new Date(day.getFullYear(),day.getMonth(),day.getDate()+1).getTime();
  const slots = [];
  for(let start=day.getTime();start<end;start+=HOUR){
    const date = new Date(start);
    slots.push({start, end:Math.min(start+HOUR,end), label:clockLabel(date), offset:offsetLabel(date)});
  }
  return slots;
}

export function citySlot(slot, timezone, browserDay) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone:timezone, calendar:"gregory", numberingSystem:"latn",
    year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"
  }).formatToParts(new Date(slot.start));
  const value = name => Number(parts.find(p=>p.type===name).value);
  const targetDay = Date.UTC(value("year"),value("month")-1,value("day"));
  const localDay = Date.UTC(browserDay.getFullYear(),browserDay.getMonth(),browserDay.getDate());
  const days = Math.round((targetDay-localDay)/86400000);
  const hour = value("hour"), minute = value("minute");
  const category = hour>=9&&hour<18 ? "work" : hour>=7&&hour<9||hour>=18&&hour<22 ? "fair" : "sleep";
  return {category, formattedTime:String(hour).padStart(2,"0")+":"+String(minute).padStart(2,"0"),
    dayOffset:days===0?"Today":(days>0?"+":"")+days+"d"};
}

export function slotContains(slot, instant) {
  return instant>=slot.start && instant<slot.end;
}

export function previewOffset(slot, now) {
  const offset = slot.start-now.getTime();
  return Math.abs(offset)<=PREVIEW_LIMIT_MS?offset:null;
}
