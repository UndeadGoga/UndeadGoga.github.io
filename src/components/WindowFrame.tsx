import { Maximize2, Minus, MoveDiagonal2, X } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { AppId } from "../config/desktop";
import { constrainWindowRect, resizeFromBottomRight } from "../window-manager/bounds";
import { useWindowManager } from "../window-manager/context";
import type { WindowRect } from "../window-manager/types";

type WindowFrameProps = {
  appId: AppId;
  title: string;
  children: ReactNode;
};

type PointerInteraction = {
  kind: "drag" | "resize";
  startX: number;
  startY: number;
  originRect: WindowRect;
};

export function WindowFrame({ appId, title, children }: WindowFrameProps) {
  const { state, close, focus, minimize, toggleMaximize, updateRect } = useWindowManager();
  const windowState = state.windows[appId];
  const interactionRef = useRef<PointerInteraction | null>(null);

  useEffect(() => {
    const constrainToViewport = () => {
      if (windowState.isMaximized) return;
      const constrainedRect = constrainWindowRect(windowState.rect, window.innerWidth, window.innerHeight);
      if (JSON.stringify(constrainedRect) !== JSON.stringify(windowState.rect)) {
        updateRect(appId, constrainedRect);
      }
    };

    constrainToViewport();
    window.addEventListener("resize", constrainToViewport);
    return () => window.removeEventListener("resize", constrainToViewport);
  }, [appId, updateRect, windowState.isMaximized, windowState.rect]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const interaction = interactionRef.current;
      if (!interaction || windowState.isMaximized) return;

      const deltaX = event.clientX - interaction.startX;
      const deltaY = event.clientY - interaction.startY;
      const nextRect = interaction.kind === "drag"
        ? constrainWindowRect(
            { ...interaction.originRect, x: interaction.originRect.x + deltaX, y: interaction.originRect.y + deltaY },
            window.innerWidth,
            window.innerHeight,
          )
        : resizeFromBottomRight(
            interaction.originRect,
            deltaX,
            deltaY,
            window.innerWidth,
            window.innerHeight,
          );

      updateRect(appId, nextRect);
    };

    const stopInteraction = () => {
      interactionRef.current = null;
      document.body.classList.remove("is-window-interacting");
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopInteraction);
    window.addEventListener("pointercancel", stopInteraction);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopInteraction);
      window.removeEventListener("pointercancel", stopInteraction);
    };
  }, [appId, updateRect, windowState.isMaximized]);

  useEffect(() => {
    if (state.focusedApp !== appId) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(appId);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [appId, close, state.focusedApp]);

  if (!windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  const startInteraction = (kind: PointerInteraction["kind"], event: ReactPointerEvent<HTMLElement>) => {
    if (windowState.isMaximized || window.innerWidth <= 760 || event.button !== 0 || (event.target as HTMLElement).closest("button")) return;

    event.preventDefault();
    focus(appId);
    interactionRef.current = {
      kind,
      startX: event.clientX,
      startY: event.clientY,
      originRect: windowState.rect,
    };
    document.body.classList.add("is-window-interacting");
  };

  const handleTitlebarDoubleClick = (event: ReactMouseEvent<HTMLElement>) => {
    if (!(event.target as HTMLElement).closest("button")) {
      toggleMaximize(appId);
    }
  };

  const handleResizeKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (windowState.isMaximized) return;

    const step = event.shiftKey ? 40 : 16;
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? step : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -step : 0;
    if (!delta) return;

    event.preventDefault();
    const nextRect = resizeFromBottomRight(
      windowState.rect,
      event.key === "ArrowRight" || event.key === "ArrowLeft" ? delta : 0,
      event.key === "ArrowDown" || event.key === "ArrowUp" ? delta : 0,
      window.innerWidth,
      window.innerHeight,
    );
    updateRect(appId, nextRect);
  };

  const windowStyle: CSSProperties & Record<string, string | number> = windowState.isMaximized
    ? { zIndex: windowState.zIndex }
    : {
        zIndex: windowState.zIndex,
        "--window-x": `${windowState.rect.x}px`,
        "--window-y": `${windowState.rect.y}px`,
        "--window-width": `${windowState.rect.width}px`,
        "--window-height": `${windowState.rect.height}px`,
      };

  return (
    <section
      className={`window-frame${windowState.isMaximized ? " window-frame--maximized" : ""}${state.focusedApp === appId ? " window-frame--focused" : ""}`}
      style={windowStyle}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${appId}-window-title`}
      onMouseDown={() => focus(appId)}
    >
      <header
        className="window-titlebar"
        onPointerDown={(event) => startInteraction("drag", event)}
        onDoubleClick={handleTitlebarDoubleClick}
      >
        <div className="window-title" id={`${appId}-window-title`}>
          <span className="window-status-dot" aria-hidden="true" />
          {title}
        </div>
        <div className="window-controls" aria-label={`${title} controls`}>
          <button type="button" className="window-control" aria-label={`Minimize ${title}`} onClick={() => minimize(appId)}>
            <Minus size={15} aria-hidden="true" />
          </button>
          <button type="button" className="window-control" aria-label={`${windowState.isMaximized ? "Restore" : "Maximize"} ${title}`} onClick={() => toggleMaximize(appId)}>
            <Maximize2 size={13} aria-hidden="true" />
          </button>
          <button type="button" className="window-control window-control--close" aria-label={`Close ${title}`} onClick={() => close(appId)}>
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className="window-body">{children}</div>
      {!windowState.isMaximized && (
        <button
          type="button"
          className="window-resize-handle"
          aria-label={`Resize ${title}`}
          onPointerDown={(event) => startInteraction("resize", event)}
          onKeyDown={handleResizeKeyDown}
        >
          <MoveDiagonal2 size={14} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
