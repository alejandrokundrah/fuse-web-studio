import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '@/lib/store';

/** Slide the arrow to the end to confirm. Enter and Space also work, for keyboard users. */
export function SwipeButton({ label, onComplete }: { label: string; onComplete: () => void }) {
 const { t } = useStore();
 const [x, setX] = useState(0);
 const [state, setState] = useState<'idle' | 'dragging' | 'done' | 'hint'>('idle');
 const start = useRef<number | null>(null);
 const end = useRef(0);
 const timer = useRef<number | undefined>(undefined);
 useEffect(() => () => window.clearTimeout(timer.current), []);

 function finish() {
  setX(end.current);
  setState('done');
  timer.current = window.setTimeout(() => { onComplete(); setX(0); setState('idle'); }, 550);
 }
 const travel = (button: HTMLButtonElement) => button.clientWidth - (button.querySelector('.swipe-knob')?.clientWidth ?? 0) - 8;
 const moved = (event: PointerEvent) => Math.min(end.current, Math.max(0, event.clientX - (start.current ?? event.clientX)));

 return <button type="button" className={`shop-button swipe is-${state}`} style={{ '--x': `${x}px` } as CSSProperties}
  onPointerDown={event => {
   if (state === 'done' || event.button !== 0) return;
   start.current = event.clientX;
   end.current = travel(event.currentTarget);
   event.currentTarget.setPointerCapture(event.pointerId);
   setState('dragging');
  }}
  onPointerMove={event => { if (start.current !== null) setX(moved(event)); }}
  onPointerUp={event => {
   if (start.current === null) return;
   const distance = moved(event);
   start.current = null;
   if (distance >= end.current * 0.85) return finish();
   setX(0);
   setState(distance < 6 ? 'hint' : 'idle');
  }}
  onPointerCancel={() => { start.current = null; setX(0); setState('idle'); }}
  onClick={event => {
   // A click with no pointer presses (detail 0) comes from the keyboard or assistive technology.
   if (event.detail !== 0 || state === 'done') return;
   end.current = travel(event.currentTarget);
   finish();
  }}>
  <span className="swipe-fill" aria-hidden="true" />
  <span className="swipe-knob" aria-hidden="true" onAnimationEnd={() => setState(current => current === 'hint' ? 'idle' : current)}>{state === 'done' ? <Check /> : <ArrowRight strokeWidth={1.7} />}</span>
  <span className="swipe-label" aria-live="polite">{state === 'done' ? t('ADDED') : label}</span>
 </button>;
}
