import { LockKeyhole } from "lucide-react";

import { cn } from "@/lib/utils";
import { TIME_ZONE } from "@/components/shared/consts/timeZone";

import { getDayClasses } from "../lib/getDayClasses";
import { getDayFlags } from "../lib/getDayFlags";
import { IDaySchedule } from "../types/IDaySchedule";

interface DayItemProps {
  day: IDaySchedule;
  zIndex: number;
  onClick: () => void;
}

export const DayItem = ({ day, zIndex, onClick }: DayItemProps) => {
  const { currDay, isToday, isPast, isWeekend } = getDayFlags({ date: day.date });
  const blockedDayLabel = day.isBlocked && day.date
    ? `${day.date.toLocaleDateString("ru-RU", { timeZone: TIME_ZONE, dateStyle: "long" })} — день заблокирован`
    : undefined;

  return (
    <div
      onClick={onClick}
      title={blockedDayLabel}
      style={{ zIndex }}
      className={cn(
        `relative w-full aspect-square rounded flex items-center justify-center text-white cursor-pointer backdrop-blur-md border border-white/15 shadow-lg`,
        getDayClasses({ isToday, isWeekend, isPast })
      )}
    >
      {day.isBlocked && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black/50"
        />
      )}

      <span className="relative flex items-center justify-center">
        {day.isBlocked ? (
          <>
            <LockKeyhole className="size-5 shrink-0 text-white sm:size-6" strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">{blockedDayLabel}</span>
          </>
        ) : (
          currDay
        )}
      </span>

      {day.userCount > 0 && (
        <span
          title="Количество записей"
          aria-label={`Записей: ${day.userCount}`}
          className={cn(
            "absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10 w-5 h-5 bg-green-900 text-white text-xs flex items-center justify-center rounded-full",
            isToday && "border border-white",
            isPast && "filter contrast-50"
          )}
        >
          {day.userCount}
        </span>
      )}
    </div>
  );
};
