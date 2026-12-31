export function mountTruck(
  host: {
    stage: HTMLElement;
    svg: SVGSVGElement;
    read: { textContent: string };
  },
  value: number,
): { set(value: number): void; destroy(): void };
