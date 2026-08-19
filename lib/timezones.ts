export type TimezoneOption = {
  value: string;
  label: string;
  tz: string | null; // null = use the browser's local timezone
};

export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { value: "LOCAL", label: "Local time", tz: null },
  { value: "WIB", label: "WIB (Jakarta)", tz: "Asia/Jakarta" },
  { value: "UTC", label: "UTC", tz: "UTC" },
  { value: "WST", label: "WST (Perth)", tz: "Australia/Perth" },
  { value: "EST", label: "EST (New York)", tz: "America/New_York" },
  { value: "PST", label: "PST (Los Angeles)", tz: "America/Los_Angeles" },
  { value: "GMT", label: "GMT (London)", tz: "Europe/London" },
  { value: "SGT", label: "SGT (Singapore)", tz: "Asia/Singapore" },
  { value: "JST", label: "JST (Tokyo)", tz: "Asia/Tokyo" },
];

// Explicit zones only (no "Local"), used for the per-field input timezone picker.
export const INPUT_TIMEZONES = TIMEZONE_OPTIONS.filter((o) => o.tz !== null);

export function formatInTimezone(date: Date, value: string): string {
  const option = TIMEZONE_OPTIONS.find((o) => o.value === value) ?? TIMEZONE_OPTIONS[0];

  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: option.tz ?? undefined,
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  return option.tz ? `${formatted} ${option.value}` : formatted;
}

function tzOf(value: string): string {
  return TIMEZONE_OPTIONS.find((o) => o.value === value)?.tz ?? "UTC";
}

function getOffsetMinutes(timeZone: string, date: Date): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const map: Record<string, string> = {};
  for (const part of dtf.formatToParts(date)) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second)
  );
  return (asUtc - date.getTime()) / 60000;
}

/**
 * Interprets a `datetime-local` input value ("YYYY-MM-DDTHH:mm") as wall-clock
 * time in `zoneValue` (a TIMEZONE_OPTIONS value) and returns the equivalent
 * UTC instant as an ISO string.
 */
export function zonedInputToUtcIso(inputValue: string, zoneValue: string): string {
  const [datePart, timePart] = inputValue.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);

  const utcGuess = Date.UTC(year, month - 1, day, hour, minute);
  const offsetMinutes = getOffsetMinutes(tzOf(zoneValue), new Date(utcGuess));
  return new Date(utcGuess - offsetMinutes * 60000).toISOString();
}

/**
 * Converts a UTC ISO string into a `datetime-local` input value representing
 * the wall-clock time in `zoneValue`.
 */
export function utcIsoToZonedInput(isoValue: string, zoneValue: string): string {
  const date = new Date(isoValue);
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: tzOf(zoneValue),
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  const map: Record<string, string> = {};
  for (const part of dtf.formatToParts(date)) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  return `${map.year}-${map.month}-${map.day}T${map.hour}:${map.minute}`;
}

// Compact set shown as a live cross-check hint under date pickers in the form.
export const FORM_HINT_ZONES = ["WIB", "UTC", "EST", "WST"];
