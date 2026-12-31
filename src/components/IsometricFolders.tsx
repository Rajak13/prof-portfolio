import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type WheelEvent } from 'react';
import { PORTFOLIO_CONFIG, type FolderItem } from '../config/portfolio';

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function IsometricFolders({
  onOpenFolder,
}: {
  onOpenFolder: (folder: FolderItem, originRect: DOMRect | null) => void;
}) {
  const folders = PORTFOLIO_CONFIG.folders;
  const count = folders.length;

  const posRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const wheelIdleTimerRef = useRef<number | null>(null);
  const hoverOutTimerRef = useRef<number | null>(null);
  const draggingRef = useRef<{ active: boolean; startX: number; lastX: number; moved: boolean }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  const [renderPos, setRenderPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      let changed = false;

      if (!draggingRef.current.active) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - posRef.current;
          posRef.current += diff * (1 - Math.exp(-10 * dt));
          if (Math.abs(diff) < 0.0015) {
            posRef.current = targetRef.current;
            targetRef.current = null;
          }
          changed = true;
        } else if (Math.abs(velRef.current) > 0.012) {
          posRef.current += velRef.current * dt;
          // Smooth exponential friction for macOS-like inertia glide
          velRef.current *= Math.exp(-4.8 * dt);
          changed = true;
        } else {
          const nearest = Math.round(posRef.current);
          const diff = nearest - posRef.current;
          if (Math.abs(diff) > 0.001) {
            posRef.current += diff * (1 - Math.exp(-14 * dt));
            changed = true;
          } else if (posRef.current !== nearest) {
            posRef.current = nearest;
            changed = true;
          }
          velRef.current = 0;
        }
      }

      if (changed) {
        setRenderPos(posRef.current);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const activeVirtual = Math.round(renderPos);
  const activeIndex = mod(activeVirtual, count);
  const isBusy = isDragging || isScrolling;
  const highlightedIndex =
    hoveredSlot !== null && !isBusy ? mod(hoveredSlot, count) : activeIndex;

  const findNearestSlot = (idx: number) => {
    const curMod = mod(activeVirtual, count);
    let delta = idx - curMod;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    return activeVirtual + delta;
  };

  const jumpToFolder = (idx: number) => {
    velRef.current = 0;
    targetRef.current = findNearestSlot(idx);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('.finder-list') || target.closest('.iso-folder__caption')) {
      return;
    }
    targetRef.current = null;
    velRef.current = 0;
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    if (Math.abs(e.clientX - draggingRef.current.startX) > 12) {
      draggingRef.current.moved = true;
      setHoveredSlot(null);
    }
    draggingRef.current.lastX = e.clientX;
    const step = -dx / 56;
    posRef.current += step;
    velRef.current = velRef.current * 0.45 + step * 34;
    setRenderPos(posRef.current);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current.active) return;
    draggingRef.current.active = false;
    setIsDragging(false);
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    targetRef.current = null;
    setHoveredSlot(null);
    setIsScrolling(true);

    if (wheelIdleTimerRef.current !== null) {
      window.clearTimeout(wheelIdleTimerRef.current);
    }
    wheelIdleTimerRef.current = window.setTimeout(() => {
      setIsScrolling(false);
    }, 140);

    const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const lineScale = e.deltaMode === 1 ? 18 : 1;
    const clamped = Math.max(-90, Math.min(90, rawDelta * lineScale));

    // Feed velocity smoothly instead of jumping position
    velRef.current = Math.max(-24, Math.min(24, velRef.current + clamped * 0.085));
  };

  // Wide window [-32 .. +32] so folders bleed past both bottom-left and top-right corners
  const slots: number[] = [];
  for (let s = activeVirtual - 32; s <= activeVirtual + 32; s++) {
    slots.push(s);
  }

  return (
    <div
      className={`iso-stage${isDragging ? ' is-dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      <div className="iso-track" aria-label="Project folders">
        {slots.map((slot) => {
          const itemIndex = mod(slot, count);
          const folder = folders[itemIndex];
          const offset = slot - renderPos;
          const isHovered = hoveredSlot === slot && !isBusy;

          // Hover gap & lift live on inner .iso-folder__hover so CSS 400ms spring never fights JS scroll
          let gapX = 0;
          let gapY = 0;
          if (hoveredSlot !== null && !isBusy) {
            const rel = slot - hoveredSlot;
            if (rel < 0) {
              gapX = -76;
              gapY = 44;
            } else if (rel > 0) {
              gapX = 88;
              gapY = -51;
            }
          }

          const x = offset * 24;
          const y = -offset * 14;
          const liftX = isHovered ? -10 : 0;
          const liftY = isHovered ? -16 : 0;
          const zIndex = isHovered ? 400 : 200 - (slot - activeVirtual);

          const outerStyle = {
            transform: `translate3d(${x}px, ${y}px, 0)`,
            zIndex,
            '--folder-color': folder.color,
            '--folder-dark': folder.colorDark,
          } as CSSProperties;

          const hoverStyle = {
            transform: `translate3d(${gapX + liftX}px, ${gapY + liftY}px, 0)`,
          } as CSSProperties;

          return (
            <div
              key={slot}
              className={`iso-folder${isHovered ? ' is-open' : ''}`}
              style={outerStyle}
              onMouseEnter={() => {
                if (hoverOutTimerRef.current !== null) {
                  window.clearTimeout(hoverOutTimerRef.current);
                  hoverOutTimerRef.current = null;
                }
                if (!isBusy) setHoveredSlot(slot);
              }}
              onMouseLeave={() => {
                if (hoverOutTimerRef.current !== null) {
                  window.clearTimeout(hoverOutTimerRef.current);
                }
                hoverOutTimerRef.current = window.setTimeout(() => {
                  setHoveredSlot((prev) => (prev === slot ? null : prev));
                }, 90);
              }}
              onClick={(e) => {
                if (draggingRef.current.moved) return;
                const isTouchOrSmall =
                  window.matchMedia('(hover: none)').matches || window.innerWidth <= 640;
                if (isTouchOrSmall && hoveredSlot !== slot) {
                  jumpToFolder(itemIndex);
                  setHoveredSlot(findNearestSlot(itemIndex));
                  return;
                }
                const folderEl = e.currentTarget.querySelector('.iso-folder__front');
                onOpenFolder(folder, folderEl ? folderEl.getBoundingClientRect() : e.currentTarget.getBoundingClientRect());
              }}
              role="button"
              tabIndex={slot === activeVirtual ? 0 : -1}
              aria-label={`${folder.name} (${folder.kind})`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  const previewEl = e.currentTarget.querySelector('.iso-folder__card--center');
                  onOpenFolder(folder, previewEl ? previewEl.getBoundingClientRect() : null);
                }
              }}
            >
              <div className="iso-folder__hover" style={hoverStyle}>
                <div className="iso-folder__iso">
                  <div className="iso-folder__back">
                    <span className="iso-folder__tab" />
                  </div>

                  {(isHovered || Math.abs(slot - activeVirtual) <= 2) && (
                    <div className="iso-folder__cards" aria-hidden="true">
                      <div className="iso-folder__card iso-folder__card--left">
                        <img src={folder.image} alt="" loading="lazy" />
                      </div>
                      <div className="iso-folder__card iso-folder__card--center">
                        <img src={folder.image} alt={folder.name} loading="eager" />
                      </div>
                      <div className="iso-folder__card iso-folder__card--right">
                        <img src={folder.image} alt="" loading="lazy" />
                      </div>
                    </div>
                  )}

                  <div className="iso-folder__front" />
                </div>

                {isHovered && (
                  <div
                    className="iso-folder__caption"
                    onMouseEnter={() => {
                      if (hoverOutTimerRef.current !== null) {
                        window.clearTimeout(hoverOutTimerRef.current);
                        hoverOutTimerRef.current = null;
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      const folderEl = e.currentTarget.parentElement?.querySelector('.iso-folder__front');
                      onOpenFolder(folder, folderEl ? folderEl.getBoundingClientRect() : null);
                    }}
                  >
                    <span className="iso-folder__caption-name">{folder.name}</span>
                    <span className="iso-folder__caption-link">View full details</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <aside
        className="finder-list"
        aria-label="Project directory"
        onMouseLeave={() => setHoveredSlot(null)}
      >
        <div className="finder-list__head">
          <span>Name</span>
          <span>Kind</span>
          <span>Year</span>
        </div>
        <div className="finder-list__rows">
          {folders.map((folder, idx) => {
            const isSelected = idx === highlightedIndex;
            return (
              <button
                key={folder.id}
                type="button"
                className={`finder-list__row${isSelected ? ' is-selected' : ''}`}
                onMouseEnter={() => setHoveredSlot(findNearestSlot(idx))}
                onClick={(e) => {
                  if (idx === activeIndex) {
                    onOpenFolder(folder, e.currentTarget.getBoundingClientRect());
                  } else {
                    jumpToFolder(idx);
                    setHoveredSlot(findNearestSlot(idx));
                  }
                }}
              >
                <span className="finder-list__name">
                  <span
                    className="finder-list__mini-folder"
                    style={{ background: folder.color }}
                    aria-hidden="true"
                  />
                  {folder.name}
                </span>
                <span className="finder-list__kind">{folder.kind}</span>
                <span className="finder-list__year">{folder.year}</span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
