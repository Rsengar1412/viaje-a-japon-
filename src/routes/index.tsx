import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Check, Clock3, Copy, MapPin, Pause, Plane, Play, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { countdown, validDeparture } from '@/lib/countdown';
import tokyo from '@/assets/tokyo-night.jpg';
import { TakeoffScene } from '@/components/TakeoffScene';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { departure?: string } => typeof search['departure'] === 'string' && validDeparture(search['departure']) ? { departure: search['departure'] } : {},
  head: () => ({ meta: [
    { title: 'Japón te espera · Cuenta atrás de tu viaje' },
    { name: 'description', content: 'Pon fecha a tu aventura. Una cuenta atrás hacia Japón con Tokio nocturno y un despegue cinematográfico.' },
    { property: 'og:title', content: 'Japón te espera · Cuenta atrás de tu viaje' },
    { property: 'og:description', content: 'Cada segundo, un poco más cerca de Japón.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: JapanCountdown,
});

function Numbers({ departure, onFinish }: { departure: string; onFinish: () => void }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);
  const time = countdown(new Date(departure).getTime(), now ?? 0);
  useEffect(() => { if (now !== null && time.finished) onFinish(); }, [time.finished, now !== null, onFinish]);
  return <div className="countdown" aria-label="Cuenta atrás del viaje">
    {(['days', 'hours', 'minutes', 'seconds'] as const).map((unit, i) => <div className="time-group" key={unit}>
      {i > 0 && <span className="time-colon" aria-hidden="true">:</span>}
      <div className={`time-tile ${unit === 'seconds' ? 'seconds-tile' : ''}`}>
        <span className="tile-hinge left"/><span className="tile-hinge right"/>
        <span className="time-number" data-testid={unit}>{now === null ? '—' : String(time[unit]).padStart(2, '0')}</span>
        <span className="time-label">{['DÍAS', 'HORAS', 'MINUTOS', 'SEGUNDOS'][i]}</span>
      </div>
    </div>)}
  </div>;
}

function JapanCountdown() {
  const { departure: chosenDate } = Route.useSearch();
  const navigate = Route.useNavigate();
  const departure = chosenDate ?? '2027-04-15T10:30';
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(departure);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => { setReady(true); setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  const date = new Date(departure);
  const dateLabel = date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  async function share() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('departure', departure);
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
    } catch { setError('No se pudo copiar. Puedes compartir la dirección de esta página.'); setEditing(true); }
  }
  const finish = () => setArrived(true);
  return <div className={`japan-app ${paused ? 'motion-paused' : ''}`}>
    <div className="city-backdrop" aria-hidden="true"><img src={tokyo} alt="" fetchPriority="high"/><div className="city-shade"/></div>
    <header className="site-header">
      <a href="#" className="wordmark" aria-label="Japón, inicio"><span className="brand-sun"/>JAPÓN<span className="wordmark-divider"/> <span className="wordmark-caption">EL VIAJE EMPIEZA AQUÍ</span></a>
      <div className="header-actions"><span className="header-tag"><span className="status-dot"/> UN SUEÑO. UN DESTINO.</span><button className="icon-button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Activar efectos' : 'Pausar efectos'}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button></div>
    </header>
    <main className="main-content">
      <div className="destination-tag"><span className="status-dot"/> PRÓXIMA PARADA: JAPÓN <span className="tag-jp">日本</span></div>
      <p className="japanese-title" lang="ja">冒険が待っている</p>
      <h1>Japón <span>te espera.</span></h1>
      <p className="intro">Hay viajes que empiezan mucho antes de despegar.<br/>El vuestro empieza con cada segundo.</p>
      <div className="departure-pill"><CalendarDays size={15}/><span>{dateLabel} <span className="date-separator">·</span> {departure.slice(11)}</span><span className="local-time">hora local</span><button aria-label="Cambiar fecha del viaje" onClick={() => { setDraft(departure); setError(''); setEditing(true); }}>Cambiar <ArrowRight size={12}/></button></div>
      <div className="countdown-container"><div className="countdown-eyebrow"><span/> {arrived ? 'LA AVENTURA COMIENZA AHORA' : 'CADA VEZ MÁS CERCA'} <span/></div><Numbers departure={departure} onFinish={finish}/></div>
      <div className="flight-path" aria-hidden="true"><span className="flight-start"/><svg viewBox="0 0 660 90" preserveAspectRatio="none"><path d="M 15 77 Q 315 100 642 12"/></svg><Plane className="route-plane" size={32} fill="currentColor" strokeWidth={1}/><span className="flight-end"/></div>
      <div className="flight-endpoints"><div><span className="airport-code">HOME</span><span>Donde empieza el sueño</span></div><div className="flight-middle"><Plane size={12}/> UN VIAJE INOLVIDABLE</div><div><span className="airport-code">JPN <span className="mini-sun"/></span><span>Donde empieza la aventura</span></div></div>
  
      <p className="demo-note">{chosenDate ? 'Vuestra fecha, vuestra aventura. La cuenta atrás ya está en marcha.' : 'Fecha de ejemplo. Elige la vuestra y la cuenta atrás comienza al instante.'}</p>
      <section className="journey-details" aria-label="Detalles de la aventura"><div><span className="detail-icon"><MapPin size={19}/></span><div><span className="detail-label">EL DESTINO</span><strong>Japón, sin límites.</strong><span>Una aventura al otro lado del mundo.</span></div></div><div><span className="detail-icon"><Clock3 size={19}/></span><div><span className="detail-label">EL MOMENTO</span><strong>Todo empieza con una fecha.</strong><span>El resto serán recuerdos.</span></div></div><div><span className="detail-icon"><Sparkles size={19}/></span><div><span className="detail-label">LA EXPERIENCIA</span><strong>Mucho más que un viaje.</strong><span>Vuestro próximo gran capítulo.</span></div></div></section>
      <div className="bottom-quote"><span lang="ja">旅は、人生を変える。</span><p>Un viaje puede cambiarlo todo.</p></div>
    </main>
    <footer><span>HECHO PARA SOÑAR. DISEÑADO PARA DESPEGAR.</span><button onClick={share}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Enlace copiado' : 'Compartir cuenta atrás'}</button><span>日本 <span className="mini-sun"/> NOS VEMOS PRONTO</span></footer>
    <Dialog open={editing} onOpenChange={setEditing}><DialogContent className="date-dialog"><DialogTitle>Pon fecha a la aventura.</DialogTitle><DialogDescription>Elige la fecha y hora de salida. La cuenta atrás usa la hora local de tu dispositivo.</DialogDescription><form onSubmit={(event) => { event.preventDefault(); if (!validDeparture(draft) || new Date(draft).getTime() <= Date.now()) { setError('Elige una fecha y hora futuras para vuestro viaje.'); return; } void navigate({ search: { departure: draft }, replace: true }); setArrived(false); setCopied(false); setEditing(false); }}><label htmlFor="departure">Fecha y hora del viaje</label><input id="departure" type="datetime-local" value={draft} onChange={e => setDraft(e.target.value)} required/>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button" type="submit">Comenzar la cuenta atrás <ArrowRight size={16}/></button></form></DialogContent></Dialog>
    {(preview || arrived) && <TakeoffScene open paused={paused} onClose={() => { setPreview(false); setArrived(false); }}/> }
  </div>;
}
