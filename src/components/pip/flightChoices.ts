// Idle movements are chosen on interaction or a timer, after hydration.
// A shuffled set keeps a visitor from seeing the same flight on every page.
function shuffledChoice<T extends string>(choices: readonly T[]) {
  let remaining: T[] = [];
  let previous: T | undefined;
  return (avoid?: T) => {
    if (!remaining.length) remaining = [...choices];
    const eligible = remaining.filter(choice => choice !== previous);
    const preferred = eligible.filter(choice => choice !== avoid);
    const candidates = preferred.length ? preferred : eligible;
    const choice = candidates[Math.floor(Math.random() * candidates.length)] ?? remaining[0];
    remaining.splice(remaining.indexOf(choice), 1);
    previous = choice;
    return choice;
  };
}

export const nextArrival = shuffledChoice(["sweep", "bank", "edge", "far-left"] as const);
export const nextHomeFlight = shuffledChoice(["sweep", "circle", "hover", "branch"] as const);
export const nextChapterFlight = shuffledChoice(["sweep", "circle", "ledge", "peek", "branch"] as const);
export const nextBranch = shuffledChoice(["sprig", "fork", "willow"] as const);
export type BranchShape = ReturnType<typeof nextBranch>;
export const between = (low: number, high: number) => low + Math.random() * (high - low);
