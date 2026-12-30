import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { CrumbField } from './crumbs';
import styles from './Hero.module.css';

export interface CrumbHandle {
  /** Viewport coordinates of the bite. */
  burst: (x: number, y: number, colors: readonly [string, string, string]) => void;
}

export function CrumbCanvas({ ref }: { ref: Ref<CrumbHandle> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<CrumbField | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const field = new CrumbField(canvas, context);
    fieldRef.current = field;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) field.resize(entry.contentRect.width, entry.contentRect.height, Math.min(devicePixelRatio, 2));
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      field.destroy();
      fieldRef.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    burst: (x, y, colors) => {
      const box = canvasRef.current?.getBoundingClientRect();
      if (box) fieldRef.current?.burst(x - box.left, y - box.top, colors);
    },
  }));

  return <canvas ref={canvasRef} className={styles.crumbs} aria-hidden="true" />;
}
