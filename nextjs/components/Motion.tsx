'use client';

import { useEffect } from 'react';
import { startMotionKit } from '@/lib/motion/kit';

// Starts the motion kit once, after hydration.
// The guard keeps React's development double run (Strict Mode) from starting it twice.
let started = false;

export default function Motion() {
  useEffect(() => {
    if (started) return;
    started = true;
    startMotionKit();
  }, []);
  return null;
}
