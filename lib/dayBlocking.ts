import { GraphQLError } from "graphql";

import type { Prisma } from "./generated/prisma";
import { getScheduleDay } from "./scheduleDay";

export async function assertDaysAreOpen(tx: Prisma.TransactionClient, dates: string[]) {
  const blockedDay = await tx.blockedDay.findFirst({
    where: {
      date: { in: dates.map(getScheduleDay) },
    },
  });

  if (blockedDay) {
    throw new GraphQLError("День заблокирован. Сначала разблокируйте его", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }
}
