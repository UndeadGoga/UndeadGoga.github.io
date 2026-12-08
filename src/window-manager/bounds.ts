import type { WindowRect } from "./types";

export const WINDOW_LIMITS = {
  minWidth: 320,
  minHeight: 220,
  edgeGap: 12,
  taskbarHeight: 48,
} as const;

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.min(Math.max(value, minimum), maximum);
}

export function constrainWindowRect(rect: WindowRect, viewportWidth: number, viewportHeight: number): WindowRect {
  const width = clamp(rect.width, WINDOW_LIMITS.minWidth, Math.max(WINDOW_LIMITS.minWidth, viewportWidth - WINDOW_LIMITS.edgeGap * 2));
  const height = clamp(rect.height, WINDOW_LIMITS.minHeight, Math.max(WINDOW_LIMITS.minHeight, viewportHeight - WINDOW_LIMITS.taskbarHeight - WINDOW_LIMITS.edgeGap * 2));
  const x = clamp(rect.x, WINDOW_LIMITS.edgeGap, Math.max(WINDOW_LIMITS.edgeGap, viewportWidth - width - WINDOW_LIMITS.edgeGap));
  const y = clamp(rect.y, WINDOW_LIMITS.edgeGap, Math.max(WINDOW_LIMITS.edgeGap, viewportHeight - WINDOW_LIMITS.taskbarHeight - height - WINDOW_LIMITS.edgeGap));

  return { x, y, width, height };
}

export function resizeFromBottomRight(
  origin: WindowRect,
  deltaX: number,
  deltaY: number,
  viewportWidth: number,
  viewportHeight: number,
): WindowRect {
  return constrainWindowRect(
    { ...origin, width: origin.width + deltaX, height: origin.height + deltaY },
    viewportWidth,
    viewportHeight,
  );
}
