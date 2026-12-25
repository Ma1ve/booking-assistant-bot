import { DateTime } from "luxon";
import { GraphQLError } from "graphql";

import { TIME_ZONE } from "@/components/shared/consts/timeZone";

// A calendar day in Moscow, stored as a PostgreSQL DATE at UTC midnight.
export function getScheduleDay(date: string): Date {
  const day = DateTime.fromISO(date, { zone: TIME_ZONE });

  if (!day.isValid) {
    throw new GraphQLError("Некорректная дата", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }

  return new Date(`${day.toISODate()}T00:00:00.000Z`);
}
