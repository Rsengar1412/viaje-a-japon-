import { describe, it, expect } from 'vitest';
import { countdown, validDeparture } from '../lib/countdown';
describe('Cuenta atrás del viaje', () => {
  it('calcula días, horas, minutos y segundos para la fecha elegida', () => {
    expect(countdown(90061000, 0)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1, finished: false });
  });
  it('termina a cero sin valores negativos', () => {
    expect(countdown(0, 5000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true });
  });
  it('solo acepta fechas y horas válidas', () => {
    expect(validDeparture('2027-04-15T10:30')).toBe(true);
    expect(validDeparture('2027-99-99T10:30')).toBe(false);
    expect(validDeparture('no es una fecha')).toBe(false);
  });
});
