// No. 05 Tesler's Law: book a flight date at three levels — the traveller does the work,
// the work is shared, or the system does it — and see that the complexity only moves.
import { useState } from "react";
import { CompareVersions, ExperimentFrame, Feedback, Meter } from "../components/ui";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_MS = 86400000;

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
const longDate = (date) =>
  date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const pad = (n) => String(n).padStart(2, "0");

/** A copy of `date` moved forward day by day until it's a Friday. */
function nextFriday(date) {
  const day = new Date(date);
  while (day.getDay() !== 5) day.setDate(day.getDate() + 1);
  return day;
}

/** A date without a year that has already passed this year means next year. */
function rollForward(date, today, yearWasOmitted) {
  if (yearWasOmitted && date < today) date.setFullYear(date.getFullYear() + 1);
  return isNaN(date.getTime()) ? null : date;
}

/**
 * Read a date the way people type it: "2025-12-12", "12/12", "12 Dec", "Dec 12",
 * "friday" or "next friday". Returns null when it can't.
 */
function readDate(text, today) {
  const input = text
    .trim()
    .toLowerCase()
    .replace(/(st|nd|rd|th)\b/g, "")
    .replace(/,/g, " ");
  if (!input) return null;
  let match = input.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) return new Date(+match[1], +match[2] - 1, +match[3]);

  match = input.match(/^(\d{1,2})[/.\- ](\d{1,2})(?:[/.\- ](\d{2,4}))?$/);
  if (match) {
    const year = match[3]
      ? match[3].length === 2
        ? 2000 + +match[3]
        : +match[3]
      : today.getFullYear();
    return rollForward(new Date(year, +match[2] - 1, +match[1]), today, !match[3]);
  }

  match = input.match(/^(\d{1,2})\s+([a-z]+)(?:\s+(\d{4}))?$/);
  if (match) {
    const month = MONTHS.indexOf(match[2].slice(0, 3));
    if (month >= 0) {
      const year = match[3] ? +match[3] : today.getFullYear();
      return rollForward(new Date(year, month, +match[1]), today, !match[3]);
    }
  }

  match = input.match(/^([a-z]+)\s+(\d{1,2})(?:\s+(\d{4}))?$/);
  if (match) {
    const month = MONTHS.indexOf(match[1].slice(0, 3));
    if (month >= 0) {
      const year = match[3] ? +match[3] : today.getFullYear();
      return rollForward(new Date(year, month, +match[2]), today, !match[3]);
    }
  }

  match = input.match(/^(next\s+)?([a-z]+)$/);
  if (match) {
    const weekday = DAYS.indexOf(match[2].slice(0, 3));
    if (weekday < 0) return null;
    const day = new Date(today);
    day.setDate(day.getDate() + 1);
    while (day.getDay() !== weekday) day.setDate(day.getDate() + 1);
    // "next friday", or a weekday within the coming week, means the one after.
    if (match[1] || (day.getTime() - today.getTime()) / DAY_MS < 7) day.setDate(day.getDate() + 7);
    return day;
  }
  return null;
}

const LEVELS = [
  {
    id: 1,
    name: "You do the work",
    user: 90,
    team: 10,
    note: "One strict format. The system does nothing to help.",
  },
  {
    id: 2,
    name: "Shared",
    user: 50,
    team: 55,
    note: "Type it however you like — the system works out what you mean.",
  },
  {
    id: 3,
    name: "System does the work",
    user: 15,
    team: 90,
    note: "Smart suggestions and a calendar. Builders handle dates, time zones and edge cases.",
  },
];

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** Today at midnight, and the flight: the first Friday at least a week away. */
function useTrip() {
  const [trip] = useState(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekAway = new Date(today);
    weekAway.setDate(weekAway.getDate() + 7);
    return { today, flight: nextFriday(weekAway) };
  });
  return trip;
}

function BookingExperiment({ onComplete }) {
  const { today, flight } = useTrip();
  const [level, setLevel] = useState(1);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [errors, setErrors] = useState(0);
  const [results, setResults] = useState({}); // level → { actions, errors }
  const current = LEVELS[level - 1];
  const strictAnswer = `${pad(flight.getDate())}/${pad(flight.getMonth() + 1)}/${flight.getFullYear()}`;

  const book = () => {
    const next = { ...results, [level]: { actions: attempts + 1, errors } };
    setResults(next);
    setError("");
    if (Object.keys(next).length >= 2) onComplete();
  };
  const fail = (message) => {
    setError(message);
    setErrors((count) => count + 1);
  };

  const submitTyped = (event) => {
    event.preventDefault();
    setAttempts((count) => count + 1);
    if (level === 1) {
      if (!/^\d{2}\/\d{2}\/\d{4}$/.test(typed.trim()))
        return fail("Invalid date. Use the format DD/MM/YYYY.");
      if (typed.trim() !== strictAnswer) {
        return fail("That date is valid, but it isn’t the flight date. Check the day and month.");
      }
      return book();
    }
    const date = readDate(typed, today);
    if (!date)
      return fail("Hmm, couldn’t read that. Try something like “12 Dec”, “next Friday” or 12/12.");
    if (!sameDay(date, flight))
      return fail(`That reads as ${longDate(date)} — not the flight date.`);
    book();
  };

  const pickDate = (date) => {
    setAttempts((count) => count + 1);
    if (sameDay(date, flight)) book();
    else fail(`${longDate(date)} isn’t the flight date.`);
  };

  const switchLevel = (next) => {
    setLevel(next);
    setTyped("");
    setError("");
    setAttempts(0);
    setErrors(0);
  };

  const reset = () => {
    switchLevel(1);
    setResults({});
  };

  const nextThreeWeeks = Array.from({ length: 21 }, (_, i) => {
    const day = new Date(today);
    day.setDate(day.getDate() + i + 1);
    return day;
  });
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const thisFriday = nextFriday(tomorrow);
  const booked = Boolean(results[level]);

  return (
    <ExperimentFrame
      title="book the flight date"
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">Where the complexity lives</span>
          <label className="flex flex-col gap-2 text-[14px] font-semibold">
            Who handles it? <span className="font-display text-xl">{current.name}</span>
            <input
              type="range"
              min={1}
              max={3}
              step={1}
              value={level}
              onChange={(event) => switchLevel(Number(event.target.value))}
              className="lm-range"
              aria-valuetext={current.name}
            />
            <span className="flex justify-between text-[12px] font-normal text-ink-muted">
              <span>User</span>
              <span>System</span>
            </span>
          </label>
          <Meter
            label="Effort for the traveller"
            value={current.user}
            max={100}
            display={`${current.user}%`}
            tone="signal"
          />
          <Meter
            label="Effort for the builders"
            value={current.team}
            max={100}
            display={`${current.team}%`}
          />
          <p className="text-[14px] text-ink-soft">{current.note}</p>
          {Object.keys(results).length >= 2 ? (
            <Feedback
              tone="correct"
              kicker="What you just felt"
              title="The complexity didn’t disappear"
            >
              {Object.entries(results)
                .map(
                  ([id, result]) =>
                    `Level ${id}: ${plural(result.actions, "attempt")}, ${plural(result.errors, "error")}`,
                )
                .join(" · ")}
              . Dates are always messy; the only choice is who deals with the mess.
            </Feedback>
          ) : (
            <p className="text-[14px] text-ink-soft">
              Book the date at two different levels to compare.
            </p>
          )}
        </>
      }
    >
      <div className="lm-trip">
        <span className="lm-placard">Your trip</span>
        <strong className="font-display text-xl">Lisbon → Berlin · {longDate(flight)}</strong>
      </div>
      {booked ? (
        <Feedback tone="correct" kicker={`Level ${level} · ${current.name}`} title="Booked.">
          <button
            type="button"
            className="lm-link font-semibold"
            onClick={() => switchLevel(level < 3 ? level + 1 : 1)}
          >
            Try level {level < 3 ? level + 1 : 1}
          </button>{" "}
          and compare how it felt.
        </Feedback>
      ) : level < 3 ? (
        <form onSubmit={submitTyped} className="flex flex-col gap-2" noValidate>
          <label htmlFor="lm-tesler-date" className="text-[15px] font-semibold">
            Departure date{level === 1 ? " (DD/MM/YYYY)" : ""}
          </label>
          <div className="flex gap-2">
            <input
              id="lm-tesler-date"
              className="lm-field"
              value={typed}
              onChange={(event) => {
                setTyped(event.target.value);
                setError("");
              }}
              placeholder={level === 1 ? "DD/MM/YYYY" : "Any way you like: “next Fri”, “12 Dec”…"}
              autoComplete="off"
              aria-invalid={Boolean(error)}
              aria-describedby="lm-tesler-error"
            />
            <button type="submit" className="lm-btn lm-btn-ink">
              Book
            </button>
          </div>
          <p
            id="lm-tesler-error"
            role="alert"
            className="min-h-[24px] text-[15px] font-semibold text-signal-text"
          >
            {error}
          </p>
        </form>
      ) : (
        <div className="flex flex-col gap-3">
          <span className="text-[15px] font-semibold">When are you flying?</span>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="lm-btn lm-btn-s" onClick={() => pickDate(thisFriday)}>
              This Friday
            </button>
            <button type="button" className="lm-btn lm-btn-s" onClick={() => pickDate(flight)}>
              Friday next week
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1" role="group" aria-label="Pick a date">
            {nextThreeWeeks.map((day) => (
              <button
                key={day.toISOString()}
                type="button"
                onClick={() => pickDate(day)}
                aria-label={longDate(day)}
                className="lm-day"
              >
                <span className="text-[10px] uppercase text-ink-muted">{DAYS[day.getDay()]}</span>
                {day.getDate()}
              </button>
            ))}
          </div>
          <p role="alert" className="min-h-[24px] text-[15px] font-semibold text-signal-text">
            {error}
          </p>
        </div>
      )}
    </ExperimentFrame>
  );
}

/** A phone field that demands bare digits, or one that cleans up whatever is typed. */
function PhoneField({ liberal }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);
  const id = liberal ? "lm-phone-liberal" : "lm-phone-strict";
  const save = (event) => {
    event.preventDefault();
    const digits = value.replace(/\D/g, "");
    if (liberal) {
      setResult(
        digits.length >= 10
          ? { ok: true, text: `Saved as +${digits.length > 10 ? digits : "1" + digits}` }
          : { ok: false, text: "That looks a few digits short." },
      );
    } else {
      setResult(
        /^\d{10}$/.test(value)
          ? { ok: true, text: "Saved." }
          : { ok: false, text: "Invalid phone number. Digits only, no spaces or symbols." },
      );
    }
  };
  return (
    <form onSubmit={save} className="flex flex-col gap-2" noValidate>
      <label htmlFor={id} className="text-[14px] font-semibold">
        Phone number
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          className="lm-field"
          inputMode="tel"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="(555) 010-4477"
        />
        <button className="lm-btn lm-btn-ink lm-btn-s" type="submit">
          Save
        </button>
      </div>
      <p
        role="status"
        className={`min-h-[22px] text-[14px] font-semibold ${result && !result.ok ? "text-signal-text" : ""}`}
      >
        {result?.text}
      </p>
      <span className="lm-caption">Try typing it with spaces, brackets or dashes.</span>
    </form>
  );
}

export function TeslersLaw({ part, onComplete }) {
  if (part === "experiment") return <BookingExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="A phone number field"
      badLabel="User carries it"
      goodLabel="System carries it"
      bad={<PhoneField />}
      good={<PhoneField liberal />}
      badText="Formatting rules are the system’s complexity, pushed onto every person who types a phone number with a space or a bracket."
      goodText="The field strips spaces, brackets and dashes itself. A few lines of code, written once, take that work away from everyone."
    />
  );
}
