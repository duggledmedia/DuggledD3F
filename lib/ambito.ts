export const sourceUrl = 'https://www.ambito.com/contenidos/dolar.html';
export type OfficialRate = { venta: number; fecha: string };

export function parseAmbito(data: unknown, now = Date.now()): OfficialRate | null {
  if (!data || typeof data !== 'object' || !('venta' in data) || !('fecha' in data)) return null;
  const { venta, fecha } = data;
  if (typeof fecha !== 'string') return null;
  const match = /^(\d{2})\/(\d{2})\/(\d{4})\s*-\s*(\d{2}):(\d{2})$/.exec(fecha.trim());
  if (!match) return null;
  const [, day, month, year, hours, minutes] = match;
  const iso = `${year}-${month}-${day}T${hours}:${minutes}:00-03:00`;
  const time = Date.parse(iso);
  if (!Number.isFinite(time) || Number(hours) > 23 || time > now + 300000 ||
      new Date(time - 10800000).getUTCDate() !== Number(day)) return null;

  // Ámbito usa coma decimal y puede agrupar los miles con puntos.
  let value: number;
  if (typeof venta === 'number') value = venta;
  else if (typeof venta === 'string' && /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(venta.trim())) {
    value = Number(venta.trim().replaceAll('.', '').replace(',', '.'));
  } else return null;
  if (!Number.isFinite(value) || value <= 0 || !Number.isSafeInteger(Math.round(value * 100)) ||
    Math.abs(value * 100 - Math.round(value * 100)) > 1e-6) return null;
  return { venta: value, fecha: fecha.trim() };
}

const ars = new Intl.NumberFormat('es-AR', {
  useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2,
});

export function inPesos(usd: number, rate: number) {
  return 'ARS ' + ars.format(Math.round(usd * Math.round(rate * 100)) / 100);
}
