import { gql } from "@apollo/client";

export const GET_DAY_BLOCKED = gql`
  query IsDayBlocked($date: String!) {
    isDayBlocked(date: $date)
  }
`;
