'use client';

import { useRef, useState, type ReactNode } from 'react';
import { SITE_PLACES } from '@/lib/about';

/*
 * Interactive redraw of the school site plan ("ผังบริเวณโรงเรียนบ้านสามแยก" in the history PDF).
 * Positions follow the original plan, not a survey: front road on top, football field in the middle,
 * north pointing left. Places drawn in the original without a number (water tower, flagpole, trees and a
 * small structure beside place 14) are decoration only. Colours come from the --map-* variables in
 * globals.css so the plan follows light and dark mode.
 *
 * The numbered list next to the map is the accessible interface: each item is a toggle button.
 * The drawing itself is one image for assistive technology, with the same list as its text alternative.
 */

const VIEW_W = 1000;
const VIEW_H = 640;

const s = {
  bldg: { fill: 'var(--map-bldg)', stroke: 'var(--map-line)', strokeWidth: 2.5 },
  gold: { fill: 'var(--map-gold)', stroke: 'var(--map-gold-line)', strokeWidth: 2.5 },
  pink: { fill: 'var(--map-pink)', stroke: 'var(--map-pink-line)', strokeWidth: 2.5 },
  roof: { fill: 'var(--map-roof)' },
  window: { fill: 'var(--map-line)', opacity: 0.3 },
} as const;

/** A row of window rectangles inside a building. */
function windows(x: number, y: number, cols: number, rows: number, gapX: number, gapY: number, w = 14, h = 12) {
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out.push(<rect key={`${r}-${c}`} x={x + c * gapX} y={y + r * gapY} width={w} height={h} rx={2} {...s.window} />);
    }
  }
  return out;
}

interface PlaceShape {
  n: number;
  /** Pin centre, in viewBox units. */
  pin: [number, number];
  shape: ReactNode;
}

const PLACES: PlaceShape[] = [
  {
    n: 1, // หอพระ
    pin: [132, 96],
    shape: (
      <>
        <rect x={48} y={124} width={60} height={12} rx={2} {...s.gold} />
        <rect x={60} y={102} width={36} height={22} {...s.gold} />
        <path d="M52 104 L78 82 L104 104 Z" fill="var(--map-gold-line)" />
        <path d="M78 82 V70" stroke="var(--map-gold-line)" strokeWidth={3} strokeLinecap="round" />
      </>
    ),
  },
  {
    n: 2, // ศาลา
    pin: [96, 176],
    shape: (
      <>
        <path d="M122 172 L170 148 L218 172 Z" fill="var(--map-gold-line)" />
        <rect x={132} y={172} width={6} height={18} fill="var(--map-gold-line)" />
        <rect x={202} y={172} width={6} height={18} fill="var(--map-gold-line)" />
        <rect x={126} y={188} width={88} height={10} rx={2} {...s.gold} />
      </>
    ),
  },
  {
    n: 3, // อาคารเรียน อบจ.ชลบุรี
    pin: [217, 292],
    shape: (
      <>
        <rect x={50} y={220} width={145} height={148} rx={6} {...s.bldg} />
        <rect x={44} y={212} width={157} height={16} rx={4} {...s.roof} />
        {windows(64, 240, 4, 4, 30, 30)}
        <rect x={110} y={346} width={24} height={22} fill="var(--map-roof)" opacity={0.7} />
      </>
    ),
  },
  {
    n: 4, // โรงอาหาร
    pin: [217, 420],
    shape: (
      <>
        <rect x={60} y={392} width={130} height={60} rx={6} {...s.gold} />
        <rect x={54} y={386} width={142} height={12} rx={4} fill="var(--map-gold-line)" />
        {windows(74, 410, 4, 2, 28, 20, 16, 10)}
      </>
    ),
  },
  {
    n: 5, // ห้องน้ำ
    pin: [217, 506],
    shape: (
      <>
        <rect x={70} y={476} width={110} height={60} rx={6} {...s.bldg} />
        <rect x={84} y={496} width={26} height={40} rx={2} fill="var(--map-roof)" opacity={0.7} />
        <rect x={140} y={496} width={26} height={40} rx={2} fill="var(--map-roof)" opacity={0.7} />
      </>
    ),
  },
  {
    n: 6, // สนามฟุตบอล
    pin: [326, 210],
    shape: (
      <>
        <rect x={292} y={176} width={456} height={273} rx={6} fill="var(--map-field)" />
        {Array.from({ length: 4 }, (_, i) => (
          <rect key={i} x={292 + 57 + i * 114} y={176} width={57} height={273} fill="var(--map-field-2)" />
        ))}
        <g fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.9}>
          <rect x={306} y={190} width={428} height={245} />
          <path d="M520 190 V435" />
          <circle cx={520} cy={312} r={36} />
          <rect x={306} y={262} width={52} height={100} />
          <rect x={682} y={262} width={52} height={100} />
        </g>
        <circle cx={520} cy={312} r={3.5} fill="#fff" />
      </>
    ),
  },
  {
    n: 7, // สนามเด็กเล่น
    pin: [318, 104],
    shape: (
      <>
        <rect x={340} y={86} width={140} height={46} rx={10} fill="var(--map-grass)" />
        <rect x={358} y={96} width={28} height={30} {...s.pink} />
        <path d="M352 98 L372 80 L392 98 Z" fill="var(--map-pink-line)" />
        <path d="M386 104 L420 128" stroke="var(--map-gold-line)" strokeWidth={6} strokeLinecap="round" />
        <path d="M424 128 L434 94 H466 L476 128" fill="none" stroke="var(--map-line)" strokeWidth={3} strokeLinejoin="round" />
        <path d="M444 94 V114 M456 94 V114" stroke="var(--map-line)" strokeWidth={1.5} />
        <rect x={439} y={114} width={10} height={4} rx={1} fill="var(--map-line)" />
        <rect x={451} y={114} width={10} height={4} rx={1} fill="var(--map-line)" />
      </>
    ),
  },
  {
    n: 8, // โรงจอดรถ
    pin: [962, 110],
    shape: (
      <>
        <path d="M822 90 H940 L932 106 H814 Z" {...s.roof} />
        <path d="M826 106 V130 M928 106 V130 M877 106 V130" stroke="var(--map-line)" strokeWidth={3} />
        <rect x={814} y={128} width={126} height={6} rx={2} fill="var(--map-road)" />
      </>
    ),
  },
  {
    n: 9, // บ้านพักครู
    pin: [962, 180],
    shape: (
      <>
        <rect x={846} y={170} width={60} height={34} {...s.gold} />
        <path d="M838 172 L876 148 L914 172 Z" {...s.roof} />
        <rect x={868} y={184} width={14} height={20} fill="var(--map-gold-line)" />
      </>
    ),
  },
  {
    n: 10, // ห้องสมุด
    pin: [962, 252],
    shape: (
      <>
        <rect x={830} y={226} width={104} height={56} rx={5} {...s.bldg} />
        <rect x={826} y={220} width={112} height={12} rx={3} {...s.roof} />
        {/* Book spines */}
        <g stroke="var(--map-line)" strokeWidth={4} opacity={0.55}>
          <path d="M850 244 V270 M858 248 V270 M866 244 V270" />
        </g>
        {windows(886, 244, 2, 1, 22, 0, 14, 16)}
      </>
    ),
  },
  {
    n: 11, // เรือนพยาบาล
    pin: [962, 328],
    shape: (
      <>
        <rect x={830} y={302} width={104} height={54} rx={5} fill="var(--map-clinic)" stroke="var(--map-line)" strokeWidth={2.5} />
        <rect x={874} y={312} width={14} height={34} rx={2} fill="#d92d20" />
        <rect x={864} y={322} width={34} height={14} rx={2} fill="#d92d20" />
      </>
    ),
  },
  {
    n: 12, // อาคารเรียน
    pin: [962, 488],
    shape: (
      <>
        <rect x={830} y={424} width={110} height={136} rx={6} {...s.pink} />
        <rect x={824} y={416} width={122} height={14} rx={4} fill="var(--map-pink-line)" />
        {windows(844, 444, 3, 4, 30, 28)}
      </>
    ),
  },
  {
    n: 13, // สนามบาสเกตบอล
    pin: [728, 534],
    shape: (
      <>
        <rect x={705} y={508} width={110} height={52} rx={4} fill="var(--map-court)" stroke="var(--map-court-line)" strokeWidth={2.5} />
        <g fill="none" stroke="var(--map-court-line)" strokeWidth={2}>
          <path d="M760 508 V560" />
          <circle cx={760} cy={534} r={9} />
          <path d="M705 522 H722 V546 H705 M815 522 H798 V546 H815" />
        </g>
      </>
    ),
  },
  {
    n: 14, // อาคารอเนกประสงค์ (โดม); the lawn in the original plan
    pin: [500, 528],
    shape: (
      <>
        <rect x={312} y={552} width={376} height={8} rx={2} fill="var(--map-road)" />
        <path
          d={Array.from({ length: 7 }, (_, i) => `M${322 + i * 59.3} 524 V552`).join(' ')}
          stroke="var(--map-line)"
          strokeWidth={3}
        />
        <rect x={306} y={504} width={388} height={24} rx={12} fill="var(--map-dome)" stroke="var(--map-line)" strokeWidth={2} />
        <path
          d={Array.from({ length: 12 }, (_, i) => `M${336 + i * 30} 508 V524`).join(' ')}
          stroke="var(--map-line)"
          strokeWidth={1.2}
          opacity={0.45}
        />
      </>
    ),
  },
];

const placeName = new Map(SITE_PLACES.map((p) => [p.n, p.name]));

/** Unnumbered features of the original plan, drawn for orientation only. */
function Scenery() {
  return (
    <g aria-hidden="true">
      {/* Front road and the driveway around the field */}
      <rect x={26} y={24} width={948} height={46} rx={10} fill="var(--map-road)" />
      <text x={560} y={54} textAnchor="middle" fontSize={18} fontWeight={600} fill="var(--map-road-text)">
        ถนนหน้าโรงเรียน
      </text>
      <rect x={243} y={66} width={26} height={84} fill="var(--map-road)" />
      <rect x={771} y={66} width={26} height={84} fill="var(--map-road)" />
      <rect x={256} y={140} width={528} height={345} rx={30} fill="none" stroke="var(--map-road)" strokeWidth={26} />
      {/* Water tower */}
      <g stroke="var(--map-line)" strokeWidth={2.5} fill="none">
        <path d="M508 98 L503 134 M532 98 L537 134 M506 112 L534 124 M534 112 L506 124" />
      </g>
      <rect x={502} y={78} width={36} height={20} rx={3} {...s.bldg} />
      {/* Flagpole */}
      <ellipse cx={520} cy={430} rx={16} ry={6} fill="var(--map-gold)" stroke="var(--map-gold-line)" strokeWidth={1.5} />
      <path d="M520 430 V392" stroke="var(--map-line)" strokeWidth={2.5} />
      <rect x={521} y={392} width={20} height={3} fill="#c8102e" />
      <rect x={521} y={395} width={20} height={3} fill="#fff" />
      <rect x={521} y={398} width={20} height={5} fill="#241e4e" />
      <rect x={521} y={403} width={20} height={3} fill="#fff" />
      <rect x={521} y={406} width={20} height={3} fill="#c8102e" />
      {/* Small structure beside place 14 (no number of its own in the original plan) */}
      <rect x={264} y={508} width={30} height={52} rx={3} {...s.bldg} />
      {/* Trees */}
      {[838, 862, 886, 910, 934].map((x) => (
        <g key={x}>
          <rect x={x - 2} y={392} width={4} height={10} fill="var(--map-gold-line)" />
          <circle cx={x} cy={386} r={10} fill="var(--map-tree)" />
        </g>
      ))}
      {/* Compass: north points left, as in the original plan */}
      <g transform="translate(930 607)">
        <circle r={22} fill="var(--map-ground)" stroke="var(--map-edge)" strokeWidth={2} />
        <path d="M-17 0 L8 -8 L2 0 L8 8 Z" fill="var(--map-line)" />
        <text x={-34} y={6} textAnchor="end" fontSize={18} fontWeight={700} fill="var(--map-road-text)">
          N
        </text>
      </g>
    </g>
  );
}

export default function SiteMap() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const shown = hovered ?? selected;
  const shownPlace = PLACES.find((p) => p.n === shown);

  const toggle = (n: number) => setSelected((cur) => (cur === n ? null : n));

  /** On narrow screens the plan scrolls sideways: bring the chosen place into view. */
  const reveal = (n: number) => {
    const box = scroller.current;
    const place = PLACES.find((p) => p.n === n);
    if (!box || !place || box.scrollWidth <= box.clientWidth) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const left = (place.pin[0] / VIEW_W) * box.scrollWidth - box.clientWidth / 2;
    box.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[1.75fr_1fr] xl:items-start">
      <figure className="site-map overflow-hidden rounded-2xl border border-border bg-surface-raised p-2 shadow-card sm:p-3">
        <div
          ref={scroller}
          tabIndex={0}
          role="region"
          aria-label="ผังบริเวณโรงเรียน (บนจอขนาดเล็กเลื่อนดูด้านข้างได้)"
          className="overflow-x-auto rounded-xl"
        >
          <div className="relative min-w-[640px] md:min-w-0">
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              role="img"
              aria-labelledby="site-map-title site-map-desc"
              className="block h-auto w-full select-none font-heading"
            >
              <title id="site-map-title">ผังบริเวณโรงเรียนบ้านสามแยก</title>
              <desc id="site-map-desc">
                ถนนหน้าโรงเรียนอยู่ด้านบน สนามฟุตบอลอยู่ตรงกลาง มีถนนภายในล้อมรอบ อาคารและสถานที่ 14 แห่งอยู่รอบสนาม
                รายชื่อสถานที่ตามหมายเลขอยู่ในรายการถัดจากผัง
              </desc>
              <rect x={10} y={10} width={980} height={565} rx={22} fill="var(--map-ground)" stroke="var(--map-edge)" strokeWidth={4} />
              <Scenery />
              {PLACES.map(({ n, shape }) => (
                <g
                  key={n}
                  onPointerEnter={() => setHovered(n)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => toggle(n)}
                  className="cursor-pointer motion-safe:transition-opacity motion-safe:duration-200"
                  opacity={shown && shown !== n ? 0.35 : 1}
                >
                  {shape}
                </g>
              ))}
              {PLACES.map(({ n, pin: [x, y] }) => {
                const on = shown === n;
                return (
                  <g
                    key={n}
                    transform={`translate(${x} ${y})`}
                    onPointerEnter={() => setHovered(n)}
                    onPointerLeave={() => setHovered(null)}
                    onClick={() => toggle(n)}
                    className="cursor-pointer"
                  >
                    {on && <circle r={26} fill="var(--map-pin-on)" opacity={0.22} />}
                    <circle
                      r={on ? 18 : 15}
                      fill={on ? 'var(--map-pin-on)' : 'var(--map-pin)'}
                      stroke="var(--map-pin-ring)"
                      strokeWidth={2.5}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={n > 9 ? 13 : 15}
                      fontWeight={700}
                      fill={on ? 'var(--map-pin-on-fg)' : 'var(--map-pin-fg)'}
                    >
                      {n}
                    </text>
                  </g>
                );
              })}
            </svg>
            {shownPlace && (
              <p
                aria-hidden="true"
                className="pointer-events-none absolute z-10 whitespace-nowrap rounded-lg border border-border bg-surface-raised px-3 py-1.5 font-heading text-sm font-semibold text-heading shadow-raised"
                style={{
                  left: `${(shownPlace.pin[0] / VIEW_W) * 100}%`,
                  top: `${(shownPlace.pin[1] / VIEW_H) * 100}%`,
                  transform: `translate(${shownPlace.pin[0] > 880 ? 'calc(-100% + 12px)' : shownPlace.pin[0] < 120 ? '-12px' : '-50%'}, ${shownPlace.pin[1] < 140 ? '26px' : 'calc(-100% - 26px)'})`,
                }}
              >
                <span className="text-accent-text">{shownPlace.n}</span> · {placeName.get(shownPlace.n)}
              </p>
            )}
          </div>
        </div>
        <figcaption className="px-2 pt-3 pb-1 text-sm leading-relaxed text-fg-muted">
          ผังโดยสังเขป จัดทำใหม่จากผังบริเวณในเอกสารประวัติโรงเรียน (หมายเลข 14 ปรับตามการใช้งานปัจจุบัน) ไม่ได้ย่อตามมาตราส่วน
          <span className="md:hidden"> · เลื่อนผังไปทางซ้าย–ขวาเพื่อดูทั้งหมด</span>
        </figcaption>
      </figure>

      <div className="rounded-2xl border border-border bg-surface-raised p-5 shadow-card sm:p-6">
        <h3 className="font-heading text-lg font-bold text-heading">รายละเอียดหมายเลข</h3>
        <p className="mt-1 text-sm text-fg-muted">เลือกชื่อสถานที่เพื่อดูตำแหน่งบนผัง</p>
        <ol className="mt-4 grid grid-cols-2 gap-1.5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-2">
          {SITE_PLACES.map(({ n, name, note }) => {
            const on = selected === n;
            return (
              <li key={n}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    toggle(n);
                    if (!on) reveal(n);
                  }}
                  onPointerEnter={() => setHovered(n)}
                  onPointerLeave={() => setHovered(null)}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[0.95rem] leading-snug transition-colors ${
                    on ? 'bg-brand-soft font-semibold text-heading' : 'text-fg hover:bg-surface-sunken'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold ${
                      on ? 'bg-primary text-primary-fg' : 'bg-accent text-accent-fg'
                    }`}
                  >
                    {n}
                  </span>
                  <span>
                    <span className="sr-only">หมายเลข {n} </span>
                    {name}
                    {note && <span className="block text-xs font-normal text-fg-muted">{note}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
