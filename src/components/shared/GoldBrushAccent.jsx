import { useId } from 'react';
import { cn } from '@/utils/cn';

/**
 * Tapered brush-fill SVG geometries (variable thickness like a calligraphy brush sweep)
 * paired with dry-bristle accent hairlines.
 */
const VARIANT_CONFIG = {
  sweepTop: {
    container: 'inset-x-0 top-0 h-32',
    viewBox: '0 0 1440 130',
    brushFillPath:
      'M-40,24 C240,4 520,58 860,20 C1120,-6 1310,44 1480,14 C1310,54 1120,6 860,32 C520,70 240,14 -40,29 Z',
    bristlePath: 'M90,42 C390,18 680,72 1010,32 C1210,8 1365,50 1468,26',
  },
  cornerTopRight: {
    container: 'right-0 top-0 h-64 w-[min(680px,88vw)]',
    viewBox: '0 0 680 250',
    brushFillPath:
      'M90,-8 C240,34 385,18 522,84 C600,122 648,176 688,236 C640,192 590,136 514,98 C378,32 238,44 90,-3 Z',
    bristlePath: 'M185,4 C315,48 430,34 552,96 C610,126 648,168 676,212',
  },
  cornerBottomLeft: {
    container: 'bottom-0 left-0 h-64 w-[min(680px,88vw)]',
    viewBox: '0 0 680 250',
    brushFillPath:
      'M-12,18 C48,96 136,158 268,188 C410,220 546,204 672,248 C540,218 402,234 260,200 C128,168 42,108 -12,24 Z',
    bristlePath: 'M18,48 C78,120 164,174 294,198 C416,220 526,208 624,238',
  },
  cornerTopLeft: {
    container: 'left-0 top-0 h-56 w-[min(620px,84vw)]',
    viewBox: '0 0 620 220',
    brushFillPath:
      'M-16,152 C74,102 168,126 286,68 C392,16 492,34 606,-10 C494,46 394,30 290,82 C174,140 80,114 -16,158 Z',
    bristlePath: 'M12,172 C104,122 196,142 310,86 C406,38 498,48 584,8',
  },
  cornerBottomRight: {
    container: 'bottom-0 right-0 h-56 w-[min(620px,84vw)]',
    viewBox: '0 0 620 220',
    brushFillPath:
      'M26,214 C164,164 304,188 432,124 C518,80 578,38 634,-8 C584,52 524,94 438,138 C312,202 172,176 26,218 Z',
    bristlePath: 'M92,216 C220,174 342,196 456,136 C532,96 586,54 628,14',
  },
  dividerRibbon: {
    container: 'inset-x-0 bottom-0 h-24',
    viewBox: '0 0 1440 96',
    brushFillPath:
      'M-30,62 C310,20 680,84 1060,38 C1255,14 1375,46 1475,26 C1375,56 1255,24 1060,48 C680,96 310,30 -30,68 Z',
    bristlePath: 'M90,72 C400,32 740,88 1120,48 C1275,32 1380,54 1460,40',
  },
};

/**
 * Decorative hand-painted faded champagne-gold brushstroke borders and background ink arcs
 * rendered behind interactive content layers without blocking clicks or causing layout shifts.
 */
export function GoldBrushAccent({ variant = 'sweepTop', tone = 'light', className }) {
  const uid = useId().replace(/:/g, '');
  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.sweepTop;

  const isDark = tone === 'dark';
  const warmGold = isDark ? '#E7CE93' : '#C6A052';
  const softGold = isDark ? '#D2B370' : '#B58D3D';
  const fillPeakOpacity = isDark ? 0.42 : 0.34;
  const bristleOpacity = isDark ? 0.28 : 0.22;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-0 select-none overflow-hidden',
        config.container,
        className
      )}
    >
      <svg
        viewBox={config.viewBox}
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={`gold-wash-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={warmGold} stopOpacity="0" />
            <stop offset="22%" stopColor={softGold} stopOpacity={fillPeakOpacity * 0.72} />
            <stop offset="52%" stopColor={warmGold} stopOpacity={fillPeakOpacity} />
            <stop offset="82%" stopColor={softGold} stopOpacity={fillPeakOpacity * 0.68} />
            <stop offset="100%" stopColor={warmGold} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`gold-dry-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={softGold} stopOpacity="0" />
            <stop offset="28%" stopColor={warmGold} stopOpacity={bristleOpacity} />
            <stop offset="76%" stopColor={softGold} stopOpacity={bristleOpacity * 0.85} />
            <stop offset="100%" stopColor={softGold} stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={config.brushFillPath} fill={`url(#gold-wash-${uid})`} />
        <path
          d={config.bristlePath}
          stroke={`url(#gold-dry-${uid})`}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
