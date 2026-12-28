import { useEffect, useRef, useState } from 'react';
import fuseLogo from '@/assets/fuse-logo-transparent.png';

/** Loading screen shown once each time the site is opened. CSS drives it, so it can never get stuck. */
export function Splash() {
 const [shown, setShown] = useState(true);
 const screen = useRef<HTMLDivElement>(null);
 // Remove it the moment its exit finishes, so the hero animations start without a gap.
 useEffect(() => {
  let mounted = true;
  const animations = screen.current?.getAnimations?.() ?? [];
  void Promise.allSettled(animations.map(animation => animation.finished)).then(() => { if (mounted) setShown(false); });
  return () => { mounted = false; };
 }, []);
 if (!shown) return null;
 return <div ref={screen} className="splash" aria-hidden="true">
  <div className="splash-brand">
   <img src={fuseLogo} alt="" width={260} height={130} />
   <span className="splash-tagline">WEAR THE VISION</span>
   <span className="splash-bar"><span /></span>
  </div>
 </div>;
}
