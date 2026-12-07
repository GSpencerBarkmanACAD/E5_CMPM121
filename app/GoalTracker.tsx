import { hasCrate, Puzzle } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goals = puzzle.layout.goals;
  const goalCount = puzzle.layout.goals.length;
  const completed = goals.filter((goal) => hasCrate(puzzle, goal));
  const completeCount = completed.length;
  return (
    <p className="goalTracker">
      Goals Filled: {completeCount} of {goalCount}
    </p>
  );
}
