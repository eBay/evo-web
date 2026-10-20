interface Move {
  to: number;
  at: number;
  speed: number;
  time: number;
}

const moves = new WeakMap<HTMLElement, Move>();
const TRANSITION_SECONDS = 0.45;
// A critically damped spring is within 1% of its target once ω·t reaches 6.64.
const STIFFNESS = 6.64 / TRANSITION_SECONDS;

const sign = (list: HTMLElement) =>
  getComputedStyle(list).direction === "rtl" ? -1 : 1;

export function scrolled(list: HTMLElement) {
  return Math.abs(list.scrollLeft);
}

export function maxScroll(list: HTMLElement) {
  return list.scrollWidth - list.clientWidth;
}

export function isMoving(list: HTMLElement) {
  return moves.has(list);
}

/** Where the list is headed, or where it is when at rest. */
function destination(list: HTMLElement) {
  return moves.get(list)?.to ?? scrolled(list);
}

/** Items in visual order, positioned from the start of the scrolled content. */
export function measure(list: HTMLElement) {
  const rtl = sign(list) === -1;
  const box = list.getBoundingClientRect();
  const position = scrolled(list);
  return Array.from(
    list.children as HTMLCollectionOf<HTMLElement>,
    (el, index) => {
      const rect = el.getBoundingClientRect();
      const start =
        position + (rtl ? box.right - rect.right : rect.left - box.left);
      return { el, index, start, end: start + rect.width };
    },
  ).sort((a, b) => a.start - b.start);
}

/** Whether each item is wholly in view, or covers the whole view. */
export function visibility(list: HTMLElement) {
  const position = scrolled(list);
  const end = position + list.clientWidth;
  const shown: boolean[] = [];
  measure(list).forEach((item) => {
    shown[item.index] =
      (item.start > position - 1 && item.end < end + 1) ||
      (item.start < position + 1 && item.end > end - 1);
  });
  return shown;
}

/**
 * Glides with a spring rather than native smooth scrolling, which restarts
 * from rest whenever it is retargeted.
 */
export function scrollToPosition(
  list: HTMLElement,
  position: number,
  behavior: "smooth" | "instant" = "smooth",
) {
  const to = Math.max(Math.min(position, maxScroll(list)), 0);
  const at = scrolled(list);
  const moving = moves.get(list);
  const stop = () => {
    moves.delete(list);
    list.style.scrollSnapType = "";
  };
  if (
    behavior === "instant" ||
    (!moving && Math.abs(to - at) < 1) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    stop();
    list.scrollTo({ left: sign(list) * to, behavior: "instant" });
  } else if (moving) {
    moving.to = to;
  } else {
    const move: Move = { to, at, speed: 0, time: performance.now() };
    moves.set(list, move);
    // Snapping would pull each frame onto the nearest item.
    list.style.scrollSnapType = "none";
    requestAnimationFrame(function step(now) {
      if (moves.get(list) !== move) return;
      if (Math.abs(scrolled(list) - move.at) > 2) return stop();
      const elapsed = Math.max(now - move.time, 0) / 1000;
      const left = move.to - move.at;
      const pull = STIFFNESS * left - move.speed;
      const decay = Math.exp(-STIFFNESS * elapsed);
      const remaining = (left + pull * elapsed) * decay;
      const arrived = Math.abs(remaining) < 0.5 && Math.abs(move.speed) < 60;
      move.speed = (STIFFNESS * (left + pull * elapsed) - pull) * decay;
      move.at = arrived ? move.to : move.to - remaining;
      move.time = now;
      if (arrived) stop();
      list.scrollTo({ left: sign(list) * move.at, behavior: "instant" });
      if (arrived) list.dispatchEvent(new Event("scrollend"));
      else requestAnimationFrame(step);
    });
  }
}

export function scrollToIndex(
  list: HTMLElement,
  index: number,
  behavior?: "smooth" | "instant",
) {
  const item = measure(list).find((it) => it.index === index);
  if (item) scrollToPosition(list, item.start, behavior);
}

/** Moves the view, and any glide under way, by `distance` at once. */
export function shiftView(list: HTMLElement, distance: number) {
  const move = moves.get(list);
  if (move) {
    move.at += distance;
    move.to += distance;
  }
  list.scrollTo({
    left: sign(list) * (scrolled(list) + distance),
    behavior: "instant",
  });
}

/**
 * Where a press in `direction` takes the list: a view onwards from where it is
 * headed, with the item cut off at that edge leading.
 */
export function pageTarget(list: HTMLElement, direction: 1 | -1) {
  const from = destination(list);
  const width = list.clientWidth;
  const items = measure(list);
  if (direction === 1) {
    return items.find(
      (item) => item.end > from + width + 1 && item.start > from + 1,
    )?.start;
  }
  const cut = items.findLast((item) => item.start < from - 1);
  if (!cut) return undefined;
  const start = items.find((item) => item.start > cut.end - width - 1)!.start;
  return start < from - 1 ? start : cut.start;
}

/** Calls `settle` whenever the list comes to rest, from a glide or by hand. */
export function onRest(
  list: HTMLElement,
  settle: () => void,
  signal: AbortSignal,
) {
  const rested = () => {
    if (!isMoving(list)) settle();
  };
  list.addEventListener("scrollend", rested, { signal });
  if (!("onscrollend" in window)) {
    // Safari before 26.2 has no scrollend.
    let timer: ReturnType<typeof setTimeout>;
    list.addEventListener(
      "scroll",
      () => {
        clearTimeout(timer);
        timer = setTimeout(rested, 100);
      },
      { passive: true, signal },
    );
    signal.addEventListener("abort", () => clearTimeout(timer));
  }
}
