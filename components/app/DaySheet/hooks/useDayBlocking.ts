import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { handleApolloError } from "@/components/shared/lib/handleApolloError";
import { GET_DAY_BLOCKED } from "../graphql/queries/getDayBlocked";

const SET_DAY_BLOCKED = gql`
  mutation SetDayBlocked($date: String!, $blocked: Boolean!) {
    setDayBlocked(date: $date, blocked: $blocked)
  }
`;

export function useDayBlocking(date: string, onSuccess?: () => void) {
  const router = useRouter();
  const [pendingBlocked, setPendingBlocked] = useState<boolean | null>(null);
  const [mutate] = useMutation<
    { setDayBlocked: boolean },
    { date: string; blocked: boolean }
  >(SET_DAY_BLOCKED);

  const setDayBlocked = async (blocked: boolean) => {
    if (!date || pendingBlocked !== null) return;

    setPendingBlocked(blocked);

    try {
      await mutate({
        variables: { date, blocked },
        update(cache, { data }) {
          if (!data) return;

          cache.writeQuery({
            query: GET_DAY_BLOCKED,
            variables: { date },
            data: { isDayBlocked: data.setDayBlocked },
          });
        },
      });

      onSuccess?.();
      router.refresh();
    } catch (error) {
      handleApolloError(error);
    } finally {
      setPendingBlocked(null);
    }
  };

  return {
    setDayBlocked,
    isSaving: pendingBlocked !== null,
    isLocking: pendingBlocked === true,
  };
}
