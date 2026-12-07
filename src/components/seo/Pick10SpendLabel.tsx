export function Pick10SpendLabel({
  points,
  hasPrimary,
}: {
  points: number;
  hasPrimary: boolean;
}) {
  if (points >= 10) {
    return <span className="loadout-detail-points">{points} / 10 Pick 10</span>;
  }

  const left = 10 - points;
  const hint = !hasPrimary
    ? `${left} left for a primary and the rest of the class`
    : left === 1
      ? "1 point left to customize"
      : `${left} points left to customize`;

  return (
    <span className="loadout-detail-points">
      {points} / 10 Pick 10
      <span className="loadout-detail-remaining"> · {hint}</span>
    </span>
  );
}
