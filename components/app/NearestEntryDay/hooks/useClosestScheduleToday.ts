import { useQuery } from "@apollo/client/react";
import { DateTime } from "luxon";

import { TIME_ZONE } from "@/components/shared/consts/timeZone";
import { GET_DAY_BLOCKED } from "@/components/app/DaySheet/graphql/queries/getDayBlocked";

import { GET_CLOSEST_SCHEDULE_TODAY } from "../graphql/queries/getClosestScheduleToday";
import { TodayClosestScheduleResponse } from "../types/todayClosestSchedule";

export function useClosestScheduleToday() {
  const todayDate = DateTime.now().setZone(TIME_ZONE).startOf("day").toJSDate().toISOString();
  const blockedDay = useQuery<{ isDayBlocked: boolean }>(GET_DAY_BLOCKED, {
    variables: { date: todayDate },
    fetchPolicy: "cache-and-network",
    pollInterval: 60000,
  });

  const { data, loading, error, refetch } = useQuery<TodayClosestScheduleResponse>(
    GET_CLOSEST_SCHEDULE_TODAY,
    {
      pollInterval: 60000,
    }
  );

  return {
    schedule: data?.todayClosestSchedule ?? null,
    todayDate,
    isDayBlocked: blockedDay.data?.isDayBlocked ?? false,
    loading: loading || (blockedDay.loading && !blockedDay.data),
    error: error ?? blockedDay.error,
    refetch,
  };
}
