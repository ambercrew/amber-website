import type { ReactNode } from "react";
import page from "../assets/screenshots/close-page.webp";
import pageDark from "../assets/screenshots/close-page-dark.webp";
import { Screenshot } from "./Screenshot";
import classes from "./Sources.module.css";

const sources: { name: string; detail: string; drawing: ReactNode }[] = [
  {
    name: "Web page",
    detail: "from its link",
    drawing: (
      <>
        <rect x="4" y="8" width="112" height="84" rx="4" className={classes.paper} />
        <path d="M4 22H116" className={classes.edge} />
        <circle cx="12" cy="15" r="2" />
        <circle cx="19" cy="15" r="2" />
        <circle cx="26" cy="15" r="2" />
        <Bar x={34} y={12} width={60} height={6} faint />
        <Bar x={12} y={28} width={96} height={7} faint />
        <Bar x={12} y={42} width={48} height={5} />
        <Lines x={12} y={53} widths={[62, 58, 63, 55, 40]} />
        <Bar x={82} y={42} width={26} height={18} faint />
        <Bar x={82} y={65} width={26} height={20} faint />
      </>
    ),
  },
  {
    name: "E-book",
    detail: "EPUB",
    drawing: (
      <>
        <path
          d="M60 20C48 11 22 10 8 15V86C22 81 48 82 60 91C72 82 98 81 112 86V15C98 10 72 11 60 20Z"
          className={classes.paper}
        />
        <path d="M60 20V91" className={classes.edge} />
        <Lines x={16} y={27} widths={[34, 34, 32, 34, 34, 30, 34, 20]} />
        <Bar x={70} y={27} width={24} height={5} />
        <Lines x={70} y={39} widths={[34, 32, 34, 34, 28, 34]} />
      </>
    ),
  },
  {
    name: "Word file",
    detail: ".docx",
    drawing: (
      <>
        <rect x="26" y="4" width="68" height="92" rx="4" className={classes.paper} />
        <Bar x={26} y={4} width={68} height={9} faint />
        <Bar x={34} y={21} width={38} height={5} />
        <Lines x={34} y={33} widths={[52, 49, 52, 30]} />
        <Bar x={34} y={64} width={28} height={4} />
        <Lines x={34} y={74} widths={[52, 46, 36]} />
      </>
    ),
  },
  {
    name: "PDF",
    detail: "text and pictures",
    drawing: (
      <>
        <rect x="26" y="4" width="68" height="92" rx="4" className={classes.paper} />
        <Bar x={40} y={11} width={40} height={4} />
        <Bar x={48} y={18} width={24} height={2} />
        <Lines x={33} y={27} widths={Array(9).fill(25)} />
        <Bar x={63} y={27} width={24} height={20} faint />
        <Lines x={63} y={52} widths={Array(5).fill(24)} />
      </>
    ),
  },
];

/** Where each source's line starts, in % of the side they're on. */
const starts = sources.map((_, index) => ((index + 0.5) * 100) / sources.length);

/** What a reader brings in, all opening as one clean page. */
export function Sources() {
  return (
    <div className={classes.sources}>
      <ul>
        {sources.map(({ name, detail, drawing }) => (
          <li key={name}>
            <svg viewBox="0 0 120 100" aria-hidden>
              {drawing}
            </svg>
            <div>
              <b>{name}</b>
              <span>{detail}</span>
            </div>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className={classes.across}>
        {starts.map((y) => (
          <path key={y} d={`M0 ${y}C60 ${y} 40 50 100 50`} />
        ))}
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className={classes.down}>
        {starts.map((x) => (
          <path key={x} d={`M${x} 0C${x} 60 50 40 50 100`} />
        ))}
      </svg>
      <div className={classes.page}>
        <Screenshot
          framed
          light={page}
          dark={pageDark}
          alt="An article in Amber with the sidebars hidden, so only its text shows"
          width={1520}
          height={1200}
        />
      </div>
    </div>
  );
}

type BarProps = { x: number; y: number; width: number; height: number; faint?: boolean };

function Bar({ faint, ...rect }: BarProps) {
  return <rect {...rect} rx="1.5" opacity={faint ? 0.4 : 1} />;
}

function Lines({ x, y, widths }: { x: number; y: number; widths: number[] }) {
  return widths.map((width, index) => (
    <Bar key={index} x={x} y={y + index * 7} width={width} height={3} />
  ));
}
