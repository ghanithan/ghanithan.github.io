/**
 * Line icons in the same hand as the nav's menu glyph: 22px box, 1.5px
 * stroke, square caps, current colour. Kept inline rather than pulling in an
 * icon library for a handful of paths.
 */
const PATHS = {
  // A square wave settling: the site's signal motif, for music.
  wave: 'M2 15 H5 V7 H8 V15 H11 V7 H14 V15 H17 V11 H20',
  // Four-point spark, for AI.
  spark: 'M11 2 V8 M11 14 V20 M2 11 H8 M14 11 H20 M8 8 L11 11 L8 14 M14 8 L11 11 L14 14',
  code: 'M8 6 L3 11 L8 16 M14 6 L19 11 L14 16',
  doc: 'M5 2 H13 L17 6 V20 H5 Z M13 2 V6 H17 M8 11 H14 M8 15 H14',
  grid: 'M3 3 H19 V19 H3 Z M3 9 H19 M9 9 V19',
  arrow: 'M4 11 H17 M12 6 L17 11 L12 16',
  // Play triangle in a frame: a Reel.
  reel: 'M2 4 H20 V18 H2 Z M9 8 V14 L14 11 Z',
  instagram: 'M3 3 H19 V19 H3 Z M15.5 6.5 H15.6',
  facebook: 'M3 3 H19 V19 H3 Z M13.5 19 V10 A3 3 0 0 1 16.5 7 H17 M10.5 12 H16.5',
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({
  name,
  size = 22,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={PATHS[name]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {name === 'instagram' && (
        <circle cx="11" cy="11" r="3.6" stroke="currentColor" strokeWidth="1.5" />
      )}
    </svg>
  );
}
