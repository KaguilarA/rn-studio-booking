/**
 * Configured local service durations and USD prices.
 */
export const services = [
  { id: 'cut', name: 'Corte de cabello', minutes: 30, price: 25 },
  { id: 'style', name: 'Corte + estilo', minutes: 60, price: 45 },
  { id: 'color', name: 'Sesión de color', minutes: 90, price: 75 },
] as const;

/**
 * Configured independent resources used by local booking availability.
 */
export const professionals = [
  { id: 'alex', name: 'Alex Rivera' },
  { id: 'sam', name: 'Sam Torres' },
] as const;
