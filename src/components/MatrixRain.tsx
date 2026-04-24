import { useEffect, useRef } from "react";

export const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CHARS =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモラリルレロ" +
      "0123456789ABCDEF!<>+-*/=^~#$%";

    const FONT_SIZE = 14;
    const SPEED = 0.45;

    type Column = {
      x: number;
      headY: number;
      bottomY: number;
      maxHeight: number;
      speed: number;
      chars: string[];
      tick: number;
    };

    let columns: Column[] = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;

    const randChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

    const CENTER_BAND_WIDTH = 760;
    const CENTER_MAX_RATIO = 0.25;
    const EDGE_MAX_RATIO = 0.65;

    const maxHeightForX = (x: number, width: number, height: number) => {
      const centerMin = (width - CENTER_BAND_WIDTH) / 2;
      const centerMax = (width + CENTER_BAND_WIDTH) / 2;

      let t: number;
      if (width <= CENTER_BAND_WIDTH) {
        t = 0;
      } else if (x >= centerMin && x <= centerMax) {
        t = 0;
      } else {
        const distFromBand = x < centerMin ? centerMin - x : x - centerMax;
        const edgeZone = Math.max(1, (width - CENTER_BAND_WIDTH) / 2);
        const linear = Math.min(1, distFromBand / edgeZone);
        t = 0.5 - Math.cos(linear * Math.PI) * 0.5;
      }

      const ratio = CENTER_MAX_RATIO + (EDGE_MAX_RATIO - CENTER_MAX_RATIO) * t;
      const jitter = (Math.random() - 0.5) * 0.04;
      return height * Math.max(0.15, ratio + jitter);
    };

    const initColumns = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const colCount = Math.floor(width / FONT_SIZE);
      columns = Array.from({ length: colCount }, (_, i) => {
        const x = i * FONT_SIZE + FONT_SIZE / 2;
        const maxHeight = maxHeightForX(x, width, height);
        const initialProgress = 0.2 + Math.random() * 0.4;
        const headY = height - maxHeight * initialProgress;
        const trailCount = Math.floor((height - headY) / FONT_SIZE);
        const chars = Array.from({ length: trailCount }, randChar);

        return {
          x,
          headY,
          bottomY: height,
          maxHeight,
          speed: SPEED * (0.6 + Math.random() * 0.9),
          chars,
          tick: Math.floor(Math.random() * 30),
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (columns.length === 0) {
        initColumns();
        return;
      }

      const newColCount = Math.floor(w / FONT_SIZE);

      if (newColCount === columns.length) {
        columns.forEach((col, i) => {
          const x = i * FONT_SIZE + FONT_SIZE / 2;
          const progress = (col.bottomY - col.headY) / col.maxHeight;
          const newMax = maxHeightForX(x, w, h);
          col.x = x;
          col.bottomY = h;
          col.maxHeight = newMax;
          col.headY = h - newMax * Math.max(0, Math.min(1, progress));
        });
        return;
      }

      const oldColumns = columns;
      columns = Array.from({ length: newColCount }, (_, i) => {
        const x = i * FONT_SIZE + FONT_SIZE / 2;
        const maxHeight = maxHeightForX(x, w, h);
        const old = oldColumns[i];
        if (old) {
          const progress = (old.bottomY - old.headY) / old.maxHeight;
          const headY = h - maxHeight * Math.max(0, Math.min(1, progress));
          return { ...old, x, bottomY: h, maxHeight, headY };
        }
        const initialProgress = 0.2 + Math.random() * 0.4;
        const headY = h - maxHeight * initialProgress;
        const trailCount = Math.floor((h - headY) / FONT_SIZE);
        return {
          x,
          headY,
          bottomY: h,
          maxHeight,
          speed: SPEED * (0.6 + Math.random() * 0.9),
          chars: Array.from({ length: trailCount }, randChar),
          tick: Math.floor(Math.random() * 30),
        };
      });
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${FONT_SIZE}px ui-monospace, "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const col of columns) {
        col.tick++;
        col.headY -= col.speed;

        const travelled = col.bottomY - col.headY;
        const fillCount = Math.max(1, Math.floor(travelled / FONT_SIZE));

        while (col.chars.length < fillCount) col.chars.push(randChar());
        if (col.tick % 3 === 0) {
          const idx = Math.floor(Math.random() * col.chars.length);
          col.chars[idx] = randChar();
        }

        for (let i = 0; i < col.chars.length; i++) {
          const y = col.bottomY - i * FONT_SIZE;
          if (y < 0) break;

          const distFromHead = col.chars.length - 1 - i;
          const alpha =
            distFromHead === 0
              ? 1.0
              : Math.max(0.05, 0.85 - distFromHead * 0.05);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fillText(col.chars[i], col.x, y);
        }

        if (col.bottomY - col.headY >= col.maxHeight) {
          col.headY = height + Math.random() * 120;
          col.chars = [];
          col.maxHeight = maxHeightForX(col.x, width, height);
          col.speed = SPEED * (0.6 + Math.random() * 0.9);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-40"
    />
  );
};
