import assert from "node:assert/strict";
import { test } from "node:test";

import { getScheduleDay } from "./scheduleDay";

test("Moscow midnight and the previous UTC evening identify the same day", () => {
  assert.equal(getScheduleDay("2026-12-27T00:00:00+03:00").toISOString(), "2026-12-27T00:00:00.000Z");
  assert.equal(getScheduleDay("2026-12-26T21:00:00Z").toISOString(), "2026-12-27T00:00:00.000Z");
});

test("date-only inputs stay on the requested Moscow calendar day", () => {
  assert.equal(getScheduleDay("2027-01-01").toISOString(), "2027-01-01T00:00:00.000Z");
});

test("Moscow day boundaries work across month and year changes", () => {
  assert.equal(getScheduleDay("2026-12-31T21:30:00Z").toISOString(), "2027-01-01T00:00:00.000Z");
  assert.equal(getScheduleDay("2026-12-31T20:59:59Z").toISOString(), "2026-12-31T00:00:00.000Z");
});

test("invalid dates are rejected before a database write", () => {
  for (const value of ["", "not-a-date", "2026-02-30"]) {
    assert.throws(() => getScheduleDay(value), { message: "Некорректная дата" });
  }
});
