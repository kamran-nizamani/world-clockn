export interface City {
  id: string;
  name: string;
  country: string;
  timezone: string; // e.g., "America/New_York"
  lat: number;
  lng: number;
  flag: string;
  description?: string;
}

export interface ClockState {
  timeZone: string;
  offset: string;
  formattedTime: string;
  formattedDate: string;
  isNight: boolean;
  offsetMinutes: number;
  dstName: string;
  isDST: boolean;
}

export interface TimezoneComparison {
  cityId: string;
  hour: number;
  timeString: string;
  dateString: string;
  status: "work" | "fair" | "sleep"; // sleep (0-7, 22-23), fair (7-9, 18-22), work (9-18)
}

export interface Alarms {
  id: string;
  cityId: string;
  label: string;
  time: string; // "HH:MM"
  isActive: boolean;
  triggered?: boolean;
}

export interface CountdownEvent {
  id: string;
  cityId: string;
  label: string;
  targetDate: string; // ISO string or simple date string
  isActive: boolean;
}

export interface GeminiResponse {
  title: string;
  content: string;
  bullets?: string[];
  jetLagTips?: string[];
}
