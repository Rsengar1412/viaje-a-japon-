import { useState } from 'react';
import { ArrowLeft, Pause, Play, RotateCcw, Navigation } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

export function TakeoffScene({ open, paused, onClose }: { open: boolean; paused: boolean; onClose: () => void }) {
  const [stopped, setStopped] = useState(paused);
  const [run, setRun] = useState(0);
  const [complete, setComplete] = useState(false);
  return <Dialog open={open} onOpenChange={value => { if (!value) onClose(); }}><DialogContent className="game-dialog" aria-describedby="flight-description">
    <DialogTitle className="sr-only">Vista previa del despegue</DialogTitle>
    <DialogDescription id="flight-description" className="sr-only">Escena cinematográfica de un avión acelerando sobre la pista y despegando rumbo a Japón. Los indicadores son una simulación visual.</DialogDescription>
    <div key={run} className={`flight-game ${stopped ? 'flight-stopped' : ''} ${complete ? 'flight-complete' : ''}`}>
      <div className="game-stars"/><div className="game-moon"/><div className="game-horizon"/>
      <div className="game-mountains"/><div className="game-mountains distant"/>
      <div className="game-city" aria-hidden="true">{Array.from({length: 22}, (_, i) => <i key={i} style={{height: `${18 + (i * 37 % 65)}px`}}/>)}</div>
      <div className="game-ground"><div className="game-grid"/></div>
      <div className="runway-world" aria-hidden="true"><div className="game-runway"><div className="runway-stripes"/><div className="runway-side left"/><div className="runway-side right"/><span className="runway-number">27</span></div></div>
      <div className="speed-streaks" aria-hidden="true">{Array.from({length: 12}, (_,i) => <i key={i} style={{left:`${i * 9}%`, animationDelay:`${i * -.17}s`}}/>)}</div>
      <div className="aircraft-shadow"/>
      <div className="game-aircraft" data-testid="takeoff-plane" onAnimationEnd={event => { if(event.animationName === 'aircraft-departure') setComplete(true); }}>
        <div className="engine-trail left"/><div className="engine-trail right"/>
        <svg viewBox="0 0 600 300" role="img" aria-label="Avión de pasajeros visto desde atrás">
          <defs><linearGradient id="aircraft-metal" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--aircraft-light)"/><stop offset=".45" stopColor="var(--aircraft-mid)"/><stop offset="1" stopColor="var(--aircraft-dark)"/></linearGradient><linearGradient id="aircraft-fin"><stop stopColor="var(--primary)"/><stop offset="1" stopColor="var(--horizon)"/></linearGradient><radialGradient id="engine-core"><stop stopColor="var(--flight-cyan)"/><stop offset=".4" stopColor="var(--aircraft-dark)"/><stop offset="1" stopColor="var(--background)"/></radialGradient></defs>
          <path d="M286 144 29 187 10 208 282 185 318 185 590 208 571 187 314 144Z" fill="url(#aircraft-metal)" stroke="var(--aircraft-mid)" strokeWidth="2"/>
          <path d="m282 181-120 62 6 9 123-34h18l123 34 6-9-120-62Z" fill="url(#aircraft-metal)"/>
          <ellipse cx="211" cy="206" rx="25" ry="30" fill="url(#aircraft-metal)"/><ellipse cx="389" cy="206" rx="25" ry="30" fill="url(#aircraft-metal)"/>
          <ellipse cx="211" cy="214" rx="18" ry="20" fill="url(#engine-core)" stroke="var(--aircraft-mid)" strokeWidth="3"/><ellipse cx="389" cy="214" rx="18" ry="20" fill="url(#engine-core)" stroke="var(--aircraft-mid)" strokeWidth="3"/>
          <path d="M300 92c-24 0-37 39-35 77 1 34 14 65 35 77 21-12 34-43 35-77 2-38-11-77-35-77Z" fill="url(#aircraft-metal)" stroke="var(--aircraft-mid)"/>
          <path d="m293 175-5-119 12-42 12 42-5 119Z" fill="url(#aircraft-fin)" stroke="var(--glow)"/><path d="m296 49 4-15 4 15v69h-8Z" fill="var(--aircraft-light)" opacity=".8"/>
          <ellipse cx="300" cy="216" rx="10" ry="14" fill="var(--aircraft-dark)"/>
          <path d="m286 239-3 20m31-20 3 20" stroke="var(--aircraft-mid)" strokeWidth="4" className="landing-gear"/>
          <circle cx="15" cy="204" r="4" fill="var(--primary)" className="wing-light"/><circle cx="585" cy="204" r="4" fill="var(--flight-cyan)" className="wing-light"/><circle cx="300" cy="151" r="3" fill="var(--glow)"/>
        </svg>
      </div>
      <div className="game-vignette"/>
      <div className="flight-hud-top"><span className="hud-brand"><Navigation size={19}/> JAPÓN <small>FLIGHT EXPERIENCE</small></span><span className="hud-live"><i/> SIMULACIÓN CINEMATOGRÁFICA</span></div>
      <div className="mission-title"><span>VUESTRO PRÓXIMO GRAN CAPÍTULO</span><h2>El sueño <em>despega.</em></h2><p>De aquí, a un mundo que os espera.</p></div>
      <div className="hud-scale left" aria-hidden="true"><span>VELOCIDAD</span><b className="speed-value"><i>080</i><i>160</i><i>280</i></b><small>NUDOS · SIMULACIÓN</small><div className="hud-ticks"/></div>
      <div className="hud-scale right" aria-hidden="true"><span>ALTITUD</span><b className="altitude-value"><i>000</i><i>120</i><i>850</i></b><small>PIES · SIMULACIÓN</small><div className="hud-ticks"/></div>
      <div className="flight-crosshair" aria-hidden="true"><span/>＋<span/></div>
      <div className="flight-status" role="status">{complete ? 'EN EL AIRE · RUMBO A JAPÓN' : stopped ? 'ESCENA EN PAUSA' : 'DESPEGUE AUTORIZADO · PISTA 27'}<span>HOME <i/> JPN</span></div>
      <div className="game-controls"><button onClick={onClose}><ArrowLeft size={16}/>Volver a la cuenta atrás</button><div><button aria-label={stopped ? 'Reanudar despegue' : 'Pausar despegue'} onClick={() => setStopped(!stopped)}>{stopped ? <Play size={16}/> : <Pause size={16}/>}</button><button onClick={() => {setRun(run + 1); setComplete(false); setStopped(false);}}><RotateCcw size={16}/>Repetir</button></div></div>
      <div className="flight-progress"><i/></div>
    </div>
  </DialogContent></Dialog>;
}
