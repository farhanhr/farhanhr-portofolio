import { useId } from "react";

export type MangaBackdropVectorsProps = {
  variant?: "right" | "left";
};

function Blossom({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="0" cy="-5" r="3.1" fill="#141417" />
      <circle cx="4.8" cy="-1.5" r="3.1" fill="#141417" />
      <circle cx="3" cy="4" r="3.1" fill="#141417" />
      <circle cx="-3" cy="4" r="3.1" fill="#141417" />
      <circle cx="-4.8" cy="-1.5" r="3.1" fill="#141417" />
      <circle cx="0" cy="0" r="1.5" fill="#FAF9F6" />
    </g>
  );
}

function SumiBranch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M418 16C386 22 366 40 342 52C318 64 300 64 282 76C264 88 258 104 238 112C218 120 200 116 182 126C164 136 158 154 138 162C118 170 100 168 82 180C64 192 48 196 30 198"
        stroke="#141417"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M342 52C336 36 326 26 312 20M282 76C276 60 266 48 252 42M238 112C224 104 210 102 196 104M182 126C170 116 156 112 142 114M138 162C126 176 110 184 94 188M82 180C70 194 54 200 38 202M30 198C22 208 12 214 2 216"
        stroke="#141417"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <Blossom cx={306} cy={66} scale={1.1} />
      <Blossom cx={252} cy={42} scale={0.85} />
      <Blossom cx={196} cy={104} scale={0.95} />
      <Blossom cx={142} cy={114} scale={0.8} />
      <Blossom cx={94} cy={188} scale={1.05} />
      <Blossom cx={38} cy={202} scale={0.75} />
    </svg>
  );
}

function SlattedSun({ className }: { className?: string }) {
  const maskId = `sun-slats-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" className={className}>
      <defs>
        <mask id={maskId}>
          <rect width="220" height="220" fill="#000000" />
          <circle cx="110" cy="110" r="84" fill="#FFFFFF" />
          <rect x="14" y="70" width="192" height="5" fill="#000000" />
          <rect x="14" y="88" width="192" height="5" fill="#000000" />
          <rect x="14" y="106" width="192" height="5" fill="#000000" />
          <rect x="14" y="124" width="192" height="5" fill="#000000" />
          <rect x="14" y="142" width="192" height="5" fill="#000000" />
          <rect x="14" y="160" width="192" height="5" fill="#000000" />
        </mask>
      </defs>
      <circle cx="110" cy="110" r="84" fill="#BE123C" mask={`url(#${maskId})`} />
    </svg>
  );
}

function BirdFlock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 22Q14 12 24 22Q34 12 44 22"
        stroke="#141417"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M52 12Q60 5 68 12Q76 5 84 12"
        stroke="#141417"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M80 32Q88 25 96 32Q104 25 112 32"
        stroke="#141417"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LeftSheetInk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 240" fill="none" aria-hidden="true" className={className}>
      <path
        d="M0 220L60 150L92 178L138 112L182 170L226 138L286 208L360 168"
        stroke="#141417"
        strokeWidth="2"
      />
      <path
        d="M0 236L44 204L78 222L120 188L168 230L210 206L260 236"
        stroke="#141417"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M16 240C58 212 90 198 128 190C152 186 174 188 196 198"
        stroke="#141417"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M128 190C118 178 104 170 88 168M88 168C80 160 68 156 56 158M196 198C208 188 222 184 236 186"
        stroke="#141417"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Blossom cx={88} cy={168} scale={0.8} />
      <Blossom cx={236} cy={186} scale={0.7} />
    </svg>
  );
}

export function MangaBackdropVectors({ variant = "right" }: MangaBackdropVectorsProps) {
  if (variant === "left") {
    return (
      <div
        aria-hidden="true"
        data-testid="manga-backdrop-left"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <LeftSheetInk className="absolute -bottom-8 -left-10 w-[340px] max-w-[85%] opacity-[0.06]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      data-testid="manga-backdrop-right"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <SumiBranch className="absolute -right-14 -top-8 w-[430px] max-w-[58%] opacity-[0.07]" />
      <SlattedSun className="absolute right-8 top-44 w-[190px] max-w-[26%] opacity-[0.08]" />
      <BirdFlock className="absolute left-6 top-24 w-[120px] opacity-[0.06]" />
    </div>
  );
}
