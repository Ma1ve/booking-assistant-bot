"use client";

import { Button } from "@/components/ui/button";

import { NearestEmptyEntry } from "./NearestEmptyEntry";
import { NearestEntry } from "./NearestEntry";
import { NearestBlockedDay } from "./NearestBlockedDay";

import { NearesetEntryDayLoader } from "./NearesetEntryDayLoader";

import { useClosestScheduleToday } from "../hooks/useClosestScheduleToday";
import { NearesetEntryDayError } from "./NearesetEntryDayError";
import { useDayBlocking } from "@/components/app/DaySheet/hooks/useDayBlocking";

interface NearesetEntryDayProps {
  handleOpenTodaySchedule: () => void;
}

export function NearesetEntryDay({ handleOpenTodaySchedule }: NearesetEntryDayProps) {
  const { schedule, todayDate, isDayBlocked, loading, error } = useClosestScheduleToday();
  const { setDayBlocked, isSaving } = useDayBlocking(todayDate);

  if (loading && !isDayBlocked) {
    return <NearesetEntryDayLoader />;
  }

  if (error && !isDayBlocked) {
    return <NearesetEntryDayError />;
  }

  const isScheduleNotExist = schedule === null;

  return (
    <div className="border-2 rounded-[10px] mt-10 border-[#27272a]">
      {isDayBlocked ? (
        <NearestBlockedDay />
      ) : isScheduleNotExist ? (
        <NearestEmptyEntry />
      ) : (
        <NearestEntry {...schedule} />
      )}

      <Button
        disabled={isSaving}
        onClick={isDayBlocked ? () => setDayBlocked(false) : handleOpenTodaySchedule}
        className="cursor-pointer hover:bg-zinc-900 text-white rounded-t-none w-full backdrop-blur-md bg-zinc-800 border border-white/15 shadow-lg"
      >
        {isDayBlocked
          ? isSaving ? "Разблокировка…" : "Разблокировать день"
          : "Приемы на сегодня"}
      </Button>
    </div>
  );
}
