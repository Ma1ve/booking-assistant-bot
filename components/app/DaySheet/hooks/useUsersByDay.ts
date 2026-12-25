import { useQuery } from "@apollo/client/react";

import { TUserForm } from "@/components/features/AddOrEditSchedule";

import { IDaySchedule } from "../../AdminMonthSchedule";

import { GET_USER_BY_DAY } from "../graphql/queries/getUserByDay";

interface UsersByDayResponse {
  usersByDay: TUserForm[];
  isDayBlocked: boolean;
}

interface UsersByDayProps {
  selectedDay: IDaySchedule | null;
}

export function useUsersByDay({ selectedDay }: UsersByDayProps) {
  const { data, loading, error } = useQuery<UsersByDayResponse>(GET_USER_BY_DAY, {
    variables: selectedDay ? { date: (selectedDay.date as Date).toISOString() } : undefined,
    skip: !selectedDay,
    fetchPolicy: "cache-and-network",
  });

  return {
    scheduleList: data?.usersByDay,
    isDayBlocked: data?.isDayBlocked ?? selectedDay?.isBlocked ?? false,
    loading,
    error,
  };
}
