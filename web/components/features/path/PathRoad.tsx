export type PathPoint = { x: number; y: number };

type PathRoadProps = {
  points: readonly PathPoint[];
  doneSegments: readonly boolean[];
  height: number;
};

function curve(from: PathPoint, to: PathPoint): string {
  const middle = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${from.x} ${middle} ${to.x} ${middle} ${to.x} ${to.y}`;
}

export function PathRoad({ points, doneSegments, height }: PathRoadProps) {
  const segments = points
    .slice(1)
    .map((point, index) => curve(points[index] ?? point, point));
  const road = segments.join(" ");

  return (
    <svg
      className="learning-path__road"
      viewBox={`-1 0 2 ${height}`}
      preserveAspectRatio="none"
      style={{ height }}
      aria-hidden
    >
      <path className="learning-path__road-edge" d={road} />
      <path className="learning-path__road-fill" d={road} />
      {segments.map((segment, index) => (
        <path
          key={segment}
          className="learning-path__road-dots"
          data-done={doneSegments[index] === true}
          d={segment}
        />
      ))}
    </svg>
  );
}
