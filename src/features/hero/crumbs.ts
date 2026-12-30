/** Crumb simulation: ballistic flight, one bounce, then rest on the pile below. */

interface Crumb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  size: number;
  shape: readonly (readonly [number, number])[];
  color: string;
  resting: boolean;
}

const GRAVITY = 2400;
const COLUMN = 5;
const MAX_CRUMBS = 340;

export class CrumbField {
  private crumbs: Crumb[] = [];
  private pile = new Float32Array(0);
  private width = 0;
  private height = 0;
  private frame = 0;
  private last = 0;
  private readonly context: CanvasRenderingContext2D;
  private readonly canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
    this.canvas = canvas;
    this.context = context;
  }

  resize(width: number, height: number, ratio: number) {
    const drop = height - this.height;
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.pile = new Float32Array(Math.ceil(width / COLUMN) + 1);
    for (const crumb of this.crumbs) if (crumb.resting) crumb.y += drop;
    this.draw();
  }

  burst(x: number, y: number, colors: readonly [string, string, string]) {
    const count = 46;
    for (let i = 0; i < count; i += 1) {
      const big = i < 7;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.5;
      const speed = 160 + Math.random() * 620;
      this.crumbs.push({
        x: x + (Math.random() - 0.5) * 70,
        y: y + (Math.random() - 0.5) * 70,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 16,
        size: big ? 6 + Math.random() * 7 : 1.5 + Math.random() * 3.5,
        shape: Array.from({ length: 7 }, (_, corner) => {
          const a = (corner / 7) * Math.PI * 2;
          const r = 0.62 + Math.random() * 0.5;
          return [Math.cos(a) * r, Math.sin(a) * r] as const;
        }),
        color: colors[Math.floor(Math.random() * Math.random() * 3)] ?? colors[0],
        resting: false,
      });
    }
    if (this.crumbs.length > MAX_CRUMBS) this.crumbs.splice(0, this.crumbs.length - MAX_CRUMBS);
    if (!this.frame) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private readonly tick = (now: number) => {
    const dt = Math.min((now - this.last) / 1000, 1 / 30);
    this.last = now;
    let moving = false;
    for (const crumb of this.crumbs) {
      if (crumb.resting) continue;
      moving = true;
      crumb.vy += GRAVITY * dt;
      crumb.vx *= 1 - 0.9 * dt;
      crumb.x += crumb.vx * dt;
      crumb.y += crumb.vy * dt;
      crumb.angle += crumb.spin * dt;
      if (crumb.x < 0 || crumb.x > this.width) {
        crumb.x = Math.min(Math.max(crumb.x, 0), this.width);
        crumb.vx *= -0.5;
      }
      const column = Math.round(crumb.x / COLUMN);
      const floor = this.height - (this.pile[column] ?? 0) - crumb.size * 0.5;
      if (crumb.y < floor) continue;
      crumb.y = floor;
      if (crumb.vy > 380) {
        crumb.vy *= -0.24;
        crumb.vx *= 0.5;
      } else {
        crumb.resting = true;
        this.pile[column] = Math.min((this.pile[column] ?? 0) + crumb.size * 0.45, 26);
      }
    }
    this.draw();
    this.frame = moving ? requestAnimationFrame(this.tick) : 0;
  };

  private draw() {
    const { context } = this;
    context.clearRect(0, 0, this.width, this.height);
    for (const crumb of this.crumbs) {
      context.save();
      context.translate(crumb.x, crumb.y);
      context.rotate(crumb.angle);
      this.trace(crumb, 1);
      context.fillStyle = crumb.color;
      context.fill();
      if (crumb.size > 5) {
        context.rotate(-crumb.angle);
        context.translate(crumb.size * 0.16, crumb.size * 0.2);
        context.rotate(crumb.angle);
        this.trace(crumb, 0.72);
        context.fillStyle = 'rgb(60 25 8 / 0.2)';
        context.fill();
      }
      context.restore();
    }
  }

  private trace(crumb: Crumb, scale: number) {
    const { context } = this;
    context.beginPath();
    for (const [x, y] of crumb.shape) context.lineTo(x * crumb.size * scale, y * crumb.size * scale);
    context.closePath();
  }
}
