import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addBooking,
  buildSlots,
  isBookings,
  nextDays,
  overlaps,
  type Booking,
} from "../src/domain/booking.ts";
const now = new Date("2026-12-18T08:00:00");
const booking: Booking = {
  id: "a",
  customer: "Alex",
  serviceId: "style",
  professionalId: "alex",
  startAt: new Date("2026-12-18T10:00:00").toISOString(),
};

test("intervals may touch without overlapping", () => {
  assert.equal(
    overlaps(booking, {
      ...booking,
      id: "b",
      startAt: new Date("2026-12-18T11:00:00").toISOString(),
    }),
    false,
  );
  assert.equal(
    overlaps(booking, {
      ...booking,
      id: "b",
      startAt: new Date("2026-12-18T10:30:00").toISOString(),
    }),
    true,
  );
});
test("professionals have independent availability", () => {
  assert.equal(overlaps(booking, { ...booking, professionalId: "sam" }), false);
});
test("service duration must fit before closing", () => {
  const slots = buildSlots("2026-12-18", "color", "alex", [], now);
  assert.equal(new Date(slots.at(-1)!.startAt).getHours(), 16);
  assert.equal(new Date(slots.at(-1)!.startAt).getMinutes(), 30);
});
test("past slots are disabled", () => {
  const slots = buildSlots(
    "2026-12-18",
    "cut",
    "alex",
    [],
    new Date("2026-12-18T09:00:00"),
  );
  assert.equal(slots[0].reason, "past");
  assert.equal(slots[1].available, true);
});
test("booked interval blocks all overlapping half-hour slots", () => {
  const slots = buildSlots("2026-12-18", "cut", "alex", [booking], now);
  assert.equal(
    slots.find((s) => new Date(s.startAt).getHours() === 10)?.reason,
    "occupied",
  );
  assert.equal(slots.filter((s) => s.reason === "occupied").length, 2);
});
test("confirmation rechecks availability and blocks duplicate reservations", () => {
  assert.equal(addBooking([], booking, now).length, 1);
  assert.throws(
    () => addBooking([booking], { ...booking, id: "b" }, now),
    /disponible/,
  );
  assert.throws(() => addBooking([booking], booking, now), /existe/);
});
test("confirmation rejects malformed names, past and off-grid times", () => {
  assert.throws(
    () => addBooking([], { ...booking, customer: " " }, now),
    /nombre/,
  );
  assert.throws(
    () => addBooking([], booking, new Date("2026-12-18T10:01:00")),
    /disponible/,
  );
  assert.throws(
    () =>
      addBooking(
        [],
        { ...booking, startAt: new Date("2026-12-18T10:15:00").toISOString() },
        now,
      ),
    /disponible/,
  );
});
test("cancellation releases the slot", () => {
  const remaining = [booking].filter((b) => b.id !== booking.id);
  assert.equal(addBooking(remaining, { ...booking, id: "b" }, now).length, 1);
});
test("calendar crosses year and month boundaries locally", () => {
  assert.deepEqual(
    nextDays(new Date("2026-12-31T23:00:00"), 2).map((d) => d.key),
    ["2026-12-31", "2027-01-01"],
  );
});
test("storage validation rejects invalid services and duplicate IDs", () => {
  assert.equal(isBookings([booking]), true);
  assert.equal(isBookings([booking, booking]), false);
  assert.equal(isBookings([{ ...booking, serviceId: "unknown" }]), false);
  assert.equal(isBookings([{ ...booking, startAt: "not-a-date" }]), false);
});

test("stored timestamps must be canonical UTC instants", () => {
  assert.equal(
    isBookings([{ ...booking, startAt: "2026-02-30T10:00:00.000Z" }]),
    false,
  );
  assert.equal(
    isBookings([{ ...booking, startAt: "2026-12-18T10:00:00" }]),
    false,
  );
});
