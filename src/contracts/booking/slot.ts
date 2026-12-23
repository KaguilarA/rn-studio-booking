/**
 * Selectable appointment interval with its availability explanation.
 */
export type Slot = {
  /**
   * Canonical ISO UTC instant at which the appointment starts.
   */
  startAt: string;
  /**
   * Whether the generated interval can currently be selected.
   */
  available: boolean;
  /**
   * Explanation for an unavailable interval, or null when selectable.
   */
  reason: 'past' | 'occupied' | null;
};
