'use client';

import { useSyncExternalStore } from 'react';
import { inPesos, sourceUrl, type OfficialRate } from '@/lib/ambito';
import styles from './pesos.module.css';

// All prices on a page share one request and a single polling interval.
type Snapshot = OfficialRate | null | 'unavailable';
let snapshot: Snapshot = null;
let pending = false;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

async function refresh() {
  if (pending || document.visibilityState === 'hidden') return;
  pending = true;
  try {
    const response = await fetch('/api/dolar-oficial', {
      cache: 'no-store', signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error();
    const data: OfficialRate = await response.json();
    if (!Number.isFinite(data.venta) || data.venta <= 0 || !data.fecha) throw new Error();
    snapshot = data;
  } catch {
    snapshot = 'unavailable';
  } finally {
    pending = false;
    listeners.forEach(notify => notify());
  }
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) {
    void refresh();
    timer = setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    window.addEventListener('pageshow', refresh);
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', refresh);
      window.removeEventListener('pageshow', refresh);
    }
  };
}

const useRate = () => useSyncExternalStore(subscribe, () => snapshot, () => null);

export function Pesos({ usd, inline = false }: { usd: number; inline?: boolean }) {
  const rate = useRate();
  const value = !rate ? 'Calculando ARS…' : rate === 'unavailable' ? 'ARS no disponible' : inPesos(usd, rate.venta);
  return <bdi className={inline ? styles.inline : styles.amount}>{inline ? ' (' + value + ')' : value}</bdi>;
}

export function RateNote() {
  const rate = useRate();
  return <div className={styles.note}>
    <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Ámbito · Dólar oficial venta ↗</a>
    <div role="status">{!rate ? 'Consultando cotización…' : rate === 'unavailable'
      ? 'Cotización temporalmente no disponible. Volvemos a consultar en un minuto.'
      : <>USD 1 = {inPesos(1, rate.venta)} · {rate.fecha} (hora argentina)</>}</div>
  </div>;
}
