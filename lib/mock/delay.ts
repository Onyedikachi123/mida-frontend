export function mockDelay(ms = 400): Promise<void> {
  const jitter = ms * 0.35;
  const duration = ms + (Math.random() * jitter * 2 - jitter);
  return new Promise((resolve) => setTimeout(resolve, Math.max(80, duration)));
}

export function mockDelayInRange(min: number, max: number): Promise<number> {
  const duration = min + Math.random() * (max - min);
  return new Promise((resolve) => setTimeout(() => resolve(duration), duration));
}
