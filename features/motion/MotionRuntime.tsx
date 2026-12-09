'use client';
import { useEffect } from 'react';
import { createStoryController } from './story-controller';
import type { Dispose, MotionState } from './types';
export function MotionRuntime() {
  useEffect(() => {
    const state: MotionState = { motion: false, progress: 0, inView: true };
    const stopStory = createStoryController(state);
    let disposed = false,
      stopScene: Dispose | undefined;
    const canvas = document.querySelector<HTMLCanvasElement>('#world');
    const stage = document.querySelector<HTMLElement>('.story-stage');
    if (canvas && stage)
      void import('./scene')
        .then(({ createScene }) => {
          if (!disposed) stopScene = createScene(canvas, stage, state);
        })
        .catch(() => document.documentElement.classList.remove('webgl-ready'));
    return () => {
      disposed = true;
      stopScene?.();
      stopStory();
    };
  }, []);
  return null;
}
