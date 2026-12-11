'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>: marked is-off while its first screen (.op__hold) is out of view. */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [off, setOff] = useState(false);
  useEffect(() => {
    const hold = ref.current?.querySelector('.op__hold');
    if (!hold || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOff(!entry.isIntersecting); });
    observer.observe(hold);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={off ? 'is-off' : undefined} />;
}
