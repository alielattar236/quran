/* رسوم القصص: لوحة لكل مشهد، بمقاس ثابت ١٦:٩، مرسومة بـ SVG داخل الصفحة.
   عائلة واحدة: أرضية نبيذية داكنة، ونور ذهبي، وظلال قريبة من السواد.
   لا يُرسم نبيّ ولا رسول: حضوره نور فقط، والمشهد حوله هو الذي يُرى. */

import React from 'react';

const GOLD = '#d9b566';
const PALE = '#f0d9a0';
const CREAM = '#fdf3d8';

type Kit = { id: string };

function Plate({ id, sky, children }: { id: string; sky: string[]; children: React.ReactNode }) {
    return (
        <svg className="qg-plate" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={sky[0]} />
                    <stop offset="46%" stopColor={sky[1]} />
                    <stop offset="72%" stopColor={sky[2]} />
                    <stop offset="100%" stopColor="#060309" />
                </linearGradient>
                <linearGradient id={`${id}-hz`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={PALE} stopOpacity="0" />
                    <stop offset="62%" stopColor={PALE} stopOpacity="0.22" />
                    <stop offset="100%" stopColor={PALE} stopOpacity="0" />
                </linearGradient>
                <radialGradient id={`${id}-g`}>
                    <stop offset="0%" stopColor={CREAM} stopOpacity="0.95" />
                    <stop offset="38%" stopColor={PALE} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={PALE} stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CREAM} stopOpacity="0.5" />
                    <stop offset="100%" stopColor={CREAM} stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${id}-h`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={PALE} stopOpacity="0" />
                    <stop offset="100%" stopColor={PALE} stopOpacity="0.15" />
                </linearGradient>
                <radialGradient id={`${id}-v`} cx="0.5" cy="0.45" r="0.8">
                    <stop offset="52%" stopColor="#000" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
                </radialGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#${id}-s)`} />
            <rect y="120" width="640" height="150" fill={`url(#${id}-hz)`} />
            {children}
            <rect width="640" height="360" fill={`url(#${id}-v)`} />
        </svg>
    );
}

function Beam({ id, x = 320, w = 50, top = 10, bottom = 290, o = 1 }: Kit & { x?: number; w?: number; top?: number; bottom?: number; o?: number }) {
    const half = w / 2;
    return (
        <g opacity={o}>
            <ellipse cx={x} cy={top + 20} rx={w * 2.1} ry={w * 1.7} fill={`url(#${id}-g)`} opacity="0.85" />
            <ellipse cx={x} cy={bottom - 6} rx={w * 1.5} ry={w * 0.5} fill={`url(#${id}-g)`} opacity="0.75" />
            <path d={`M${x - half * 1.5} ${top} L${x + half * 1.5} ${top} L${x + half * 0.45} ${bottom} L${x - half * 0.45} ${bottom} Z`} fill={`url(#${id}-b)`} opacity="0.5" />
            <path d={`M${x - half * 0.42} ${top} L${x + half * 0.42} ${top} L${x + half * 0.16} ${bottom} L${x - half * 0.16} ${bottom} Z`} fill={CREAM} opacity="0.55" />
            <path d={`M${x - half * 0.12} ${top} L${x + half * 0.12} ${top} L${x + half * 0.05} ${bottom} L${x - half * 0.05} ${bottom} Z`} fill="#fffdf4" opacity="0.7" />
        </g>
    );
}

function Stars({ n = 40, y = 220, seed = 0 }: { n?: number; y?: number; seed?: number }) {
    const out = [];
    for (let i = 0; i < n; i += 1) {
        const k = i + seed * 17;
        out.push(<circle key={i} cx={((k * 137.5) % 632) + 4} cy={((k * 71.3) % y) + 6} r={i % 9 === 0 ? 1.6 : i % 3 === 0 ? 1 : 0.7} fill={CREAM} opacity={0.22 + ((k * 13) % 62) / 100} />);
    }
    return <g>{out}</g>;
}

function Dunes({ base = 276, tone = '#150a11' }: { base?: number; tone?: string }) {
    return (
        <g>
            <path d={`M0 ${base} C 130 ${base - 30}, 250 ${base + 14}, 360 ${base - 8} C 480 ${base - 34}, 570 ${base + 16}, 640 ${base - 4} L640 360 L0 360 Z`} fill={tone} />
            <path d={`M0 ${base} C 130 ${base - 30}, 250 ${base + 14}, 360 ${base - 8} C 480 ${base - 34}, 570 ${base + 16}, 640 ${base - 4}`} fill="none" stroke={PALE} strokeOpacity="0.16" strokeWidth="1.4" />
            <path d={`M0 ${base + 38} C 160 ${base + 8}, 280 ${base + 52}, 420 ${base + 24} C 530 ${base + 2}, 590 ${base + 48}, 640 ${base + 30} L640 360 L0 360 Z`} fill="#08030a" />
        </g>
    );
}

function Water({ id, y = 250, h = 110 }: Kit & { y?: number; h?: number }) {
    return (
        <g>
            <rect x="0" y={y} width="640" height={h} fill="#08101d" />
            <rect x="0" y={y} width="640" height={h} fill={`url(#${id}-h)`} opacity="0.6" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d={`M10 ${y + 16 + i * 15} q 40 -6 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} fill="none" stroke={PALE} strokeOpacity={0.1 + i * 0.03} strokeWidth="1.2" />
            ))}
        </g>
    );
}

function Fire({ id, x = 320, y = 300, s = 1 }: Kit & { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <ellipse cx="0" cy="-70" rx="160" ry="130" fill={`url(#${id}-g)`} opacity="0.5" />
            <path d="M-78 0 C -88 -54, -44 -78, -32 -130 C -10 -98, -6 -66, 0 -76 C 10 -118, 28 -140, 44 -162 C 56 -108, 76 -76, 66 -32 C 60 -6, 32 0, 0 2 C -28 4, -70 6, -78 0 Z" fill="#df8438" opacity="0.85" />
            <path d="M-44 2 C -50 -38, -24 -54, -18 -92 C -2 -66, 2 -44, 8 -52 C 18 -82, 28 -94, 34 -112 C 42 -76, 52 -50, 46 -22 C 40 -4, 22 2, 0 4 C -20 6, -38 6, -44 2 Z" fill={PALE} opacity="0.9" />
            <path d="M-18 4 C -22 -20, -8 -32, -4 -52 C 8 -32, 12 -20, 14 -6 C 14 2, 4 6, -2 6 C -10 6, -16 6, -18 4 Z" fill={CREAM} />
        </g>
    );
}

function Palm({ x, y, s = 1, tone = '#080309' }: { x: number; y: number; s?: number; tone?: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill={tone}>
            <path d="M0 0 C -5 -32, -2 -62, 5 -88 L13 -88 C 7 -60, 7 -30, 11 0 Z" />
            {[-1, 1].map((d) =>
                [0, 1, 2].map((i) => (
                    <path key={`${d}${i}`} d={`M9 -88 C ${9 + d * (36 + i * 12)} ${-100 - i * 6}, ${9 + d * (54 + i * 12)} ${-86 + i * 4}, ${9 + d * (62 + i * 14)} ${-70 + i * 10}`} fill="none" stroke={tone} strokeWidth="4" strokeLinecap="round" />
                ))
            )}
        </g>
    );
}

function Skyline({ x = 0, y = 300, s = 1, tone = '#0c050c' }: { x?: number; y?: number; s?: number; tone?: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill={tone}>
            <rect x="30" y="-58" width="54" height="58" />
            <rect x="96" y="-86" width="38" height="86" />
            <rect x="146" y="-44" width="62" height="44" />
            <rect x="220" y="-72" width="44" height="72" />
            <rect x="276" y="-34" width="70" height="34" />
            <rect x="358" y="-94" width="40" height="94" />
            <rect x="410" y="-52" width="56" height="52" />
            <rect x="478" y="-76" width="46" height="76" />
            <rect x="536" y="-40" width="64" height="40" />
            <path d="M96 -86 l19 -24 19 24 Z" />
            <path d="M358 -94 l20 -26 20 26 Z" />
            <path d="M220 -72 l22 -22 22 22 Z" />
        </g>
    );
}

function Mountain({ x = 320, y = 300, s = 1, tone = '#0c0509', lit }: { x?: number; y?: number; s?: number; tone?: string; lit?: boolean }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-280 0 L-130 -156 L-46 -74 L40 -196 L146 -62 L236 -136 L310 0 Z" fill={tone} />
            {lit ? <path d="M40 -196 L74 -152 L40 -126 L6 -152 Z" fill={PALE} opacity="0.35" /> : null}
        </g>
    );
}

function Ark({ x = 320, y = 268, s = 1, tone = '#0a0409' }: { x?: number; y?: number; s?: number; tone?: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-150 0 C -140 36, 140 36, 150 0 L120 -20 L-120 -20 Z" fill={tone} />
            <path d="M-118 -20 L-104 -72 L104 -72 L118 -20 Z" fill={tone} opacity="0.94" />
            <path d="M-38 -72 L-38 -112 L38 -112 L38 -72 Z" fill={tone} />
            <path d="M-150 0 C -140 36, 140 36, 150 0" fill="none" stroke={GOLD} strokeOpacity="0.34" strokeWidth="1.6" />
            <path d="M-104 -72 L104 -72" stroke={GOLD} strokeOpacity="0.22" strokeWidth="1.4" />
        </g>
    );
}

function Whale({ x = 320, y = 250, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#05080f" stroke={GOLD} strokeOpacity="0.2" strokeWidth="1.4">
            <path d="M-180 0 C -158 -74, -44 -90, 62 -72 C 124 -62, 164 -30, 180 -4 C 152 44, 40 58, -62 46 C -134 36, -174 22, -180 0 Z" />
            <path d="M180 -4 C 200 -34, 220 -42, 232 -54 C 222 -22, 218 -6, 214 12 C 204 6, 192 0, 180 -4 Z" />
        </g>
    );
}

function Mihrab({ x = 320, y = 336, s = 1, tone = '#0b050b' }: { x?: number; y?: number; s?: number; tone?: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={tone}>
            <path d="M-116 0 L-116 -124 C -116 -196, 116 -196, 116 -124 L116 0" strokeWidth="16" />
            <path d="M-74 0 L-74 -120 C -74 -168, 74 -168, 74 -120 L74 0" strokeWidth="4" strokeOpacity="0.55" />
        </g>
    );
}

function Well({ x = 320, y = 306, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <ellipse cx="0" cy="0" rx="88" ry="22" fill="#04020a" />
            <path d="M-88 -4 C -88 -36, -42 -48, 0 -48 C 42 -48, 88 -36, 88 -4" fill="#0a0409" />
            <ellipse cx="0" cy="-4" rx="88" ry="22" fill="none" stroke={GOLD} strokeOpacity="0.26" strokeWidth="2" />
            <path d="M-72 -46 L-72 -152 M72 -46 L72 -152 M-72 -152 L72 -152" stroke="#0a0409" strokeWidth="6" />
            <path d="M0 -152 L0 -106" stroke={PALE} strokeOpacity="0.45" strokeWidth="2" />
        </g>
    );
}

function Palace({ x = 320, y = 336, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0b050b">
            {[-150, -90, -30, 30, 90, 150].map((px) => (
                <rect key={px} x={px - 11} y="-190" width="22" height="190" />
            ))}
            <rect x="-176" y="-208" width="352" height="18" />
            <path d="M-176 -208 L-120 -244 L-64 -208 Z" />
            <path d="M64 -208 L120 -244 L176 -208 Z" />
            <path d="M-30 -208 L0 -252 L30 -208 Z" />
        </g>
    );
}

function Ship({ x = 320, y = 270, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#080409">
            <path d="M-96 0 C -84 22, 84 22, 96 0 L76 -12 L-76 -12 Z" />
            <path d="M-2 -12 L-2 -112" stroke="#080409" strokeWidth="5" />
            <path d="M0 -110 C 40 -96, 54 -70, 50 -34 L0 -34 Z" />
            <path d="M-4 -100 C -36 -88, -46 -66, -42 -38 L-4 -38 Z" />
            <path d="M-96 0 C -84 22, 84 22, 96 0" fill="none" stroke={GOLD} strokeOpacity="0.3" strokeWidth="1.5" />
        </g>
    );
}

function Camel({ x = 400, y = 292, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0a0407">
            <path d="M-72 0 C -78 -22, -62 -38, -40 -40 C -26 -42, -14 -54, -4 -62 C 10 -70, 28 -64, 34 -48 C 40 -32, 36 -16, 44 -8 L50 0 L32 0 L26 -12 L-22 -12 L-26 0 Z" />
            <path d="M34 -48 C 44 -62, 54 -66, 62 -60 C 56 -52, 50 -46, 44 -40 Z" />
            <path d="M-40 -40 C -46 -52, -40 -60, -30 -60" fill="none" stroke="#0a0407" strokeWidth="5" strokeLinecap="round" />
        </g>
    );
}

function Cave({ x = 320, y = 340, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0a0409">
            <path d="M-260 0 L-260 -120 C -240 -200, -140 -230, -70 -200 L-40 -186 L-10 -200 C 60 -232, 150 -206, 176 -140 L190 0 Z" />
            <path d="M-46 0 C -50 -60, -30 -110, 0 -118 C 30 -110, 50 -60, 46 0 Z" fill="#04010a" />
            {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M-44 ${-20 - i * 22} q 44 ${12 + i * 4} 88 0`} fill="none" stroke={PALE} strokeOpacity="0.18" strokeWidth="1" />
            ))}
        </g>
    );
}

function Door({ x = 320, y = 340, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x="-230" y="-260" width="460" height="260" fill="#0b050a" />
            <path d="M-46 0 L-46 -104 C -46 -150, 46 -150, 46 -104 L46 0 Z" fill="#05020a" />
            <path d="M-46 0 L-46 -104 C -46 -150, 46 -150, 46 -104 L46 0" fill="none" stroke={GOLD} strokeOpacity="0.3" strokeWidth="2" />
            <circle cx="30" cy="-52" r="3" fill={GOLD} opacity="0.7" />
        </g>
    );
}

function Idols({ x = 320, y = 316, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0b050b">
            <rect x="-150" y="-84" width="34" height="84" />
            <rect x="-96" y="-66" width="30" height="66" />
            <rect x="-40" y="-92" width="30" height="92" />
            <rect x="16" y="-58" width="34" height="58" />
            <rect x="66" y="-104" width="38" height="104" />
            <rect x="120" y="-70" width="30" height="70" />
            <g transform="rotate(-24 90 20)">
                <rect x="56" y="-118" width="38" height="104" />
            </g>
            <rect x="-160" y="-4" width="320" height="10" />
        </g>
    );
}

function Plant({ x = 320, y = 320, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0 0 C -6 -30, -2 -54, 4 -76" fill="none" stroke="#1b2a18" strokeWidth="6" />
            {[0, 1, 2, 3, 4].map((i) => (
                <ellipse key={i} cx={i % 2 ? 30 + i * 8 : -26 - i * 8} cy={-30 - i * 14} rx="30" ry="17" fill="#1b2a18" transform={`rotate(${i % 2 ? 18 : -18} ${i % 2 ? 30 + i * 8 : -26 - i * 8} ${-30 - i * 14})`} />
            ))}
            <ellipse cx="0" cy="-78" rx="18" ry="14" fill="#22351d" />
        </g>
    );
}

function Granary({ x = 320, y = 330, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0b050b">
            {[-180, -120, -60, 0, 60, 120, 180].map((px) => (
                <path key={px} d={`M${px - 26} 0 L${px - 22} -96 C ${px - 20} -128, ${px + 20} -128, ${px + 22} -96 L${px + 26} 0 Z`} />
            ))}
            <rect x="-210" y="-8" width="420" height="10" />
        </g>
    );
}

function Throne({ x = 320, y = 330, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-120 0 L-120 -150 C -120 -210, 120 -210, 120 -150 L120 0 Z" fill="#0b050b" />
            <path d="M-120 -150 C -120 -210, 120 -210, 120 -150" fill="none" stroke={GOLD} strokeOpacity="0.35" strokeWidth="2" />
            <rect x="-170" y="-14" width="340" height="14" fill="#0b050b" />
            <path d="M-60 -2 L-60 -76 M60 -2 L60 -76" stroke="#0b050b" strokeWidth="10" />
        </g>
    );
}

function Ashes({ x = 320, y = 320, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0d0a0c">
            <path d="M-150 0 L-140 -80 L-60 -104 L20 -88 L90 -100 L150 -70 L156 0 Z" />
            <path d="M-60 -104 L-40 -150 L10 -158 L40 -120 L20 -88 Z" fill="#120e11" />
            <path d="M-40 -150 L-10 -176 L26 -152" fill="none" stroke="#171216" strokeWidth="6" />
        </g>
    );
}

function Kaaba({ x = 320, y = 316, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x="-64" y="-112" width="128" height="112" fill="#0b050b" />
            <rect x="-64" y="-112" width="128" height="12" fill={GOLD} opacity="0.4" />
            <rect x="-64" y="-74" width="128" height="7" fill={GOLD} opacity="0.25" />
            <ellipse cx="0" cy="6" rx="150" ry="26" fill="none" stroke={GOLD} strokeOpacity="0.2" strokeWidth="1.4" />
        </g>
    );
}

function Cliff({ side = 1, tone = '#180a0e' }: { side?: number; tone?: string }) {
    return (
        <g transform={side > 0 ? undefined : 'translate(640 0) scale(-1 1)'} fill={tone}>
            <path d="M0 360 L0 150 L92 118 L172 182 L244 138 L306 202 L306 360 Z" />
        </g>
    );
}

type Make = (id: string, seed: number) => React.ReactNode;

const ART: Record<string, Make> = {
    garden: (id) => (
        <Plate id={id} sky={['#1e0b16', '#3c1122', '#12060d']}>
            <Stars n={26} y={140} />
            <Beam id={id} x={470} w={38} top={20} bottom={276} o={0.75} />
            <Dunes base={272} />
            <Palm x={120} y={302} s={1.5} />
            <Palm x={196} y={314} s={1.1} />
            <Palm x={556} y={308} s={1.3} />
        </Plate>
    ),
    clay: (id) => (
        <Plate id={id} sky={['#251119', '#3f1b23', '#150a10']}>
            <rect y="200" width="640" height="160" fill={`url(#${id}-h)`} opacity="0.4" />
            <path d="M0 266 C 140 248, 260 286, 400 262 C 510 244, 580 282, 640 266 L640 360 L0 360 Z" fill="#1a0b12" />
            <path d="M206 306 C 246 264, 300 250, 340 252 C 394 254, 432 280, 456 310 Z" fill="#251017" />
            <Beam id={id} x={330} w={74} top={6} bottom={312} />
            <ellipse cx="330" cy="312" rx="126" ry="16" fill={PALE} opacity="0.12" />
        </Plate>
    ),
    names: (id) => (
        <Plate id={id} sky={['#0e0a1c', '#1d1436', '#0a0614']}>
            <Stars n={54} y={300} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <g key={i} opacity={0.45 + (i % 3) * 0.16}>
                    <rect x={70 + i * 66} y={116 + (i % 4) * 28} width="34" height="34" rx="6" fill="none" stroke={GOLD} strokeWidth="1.4" transform={`rotate(${(i % 5) * 9 - 18} ${87 + i * 66} ${133 + (i % 4) * 28})`} />
                    <path d={`M${70 + i * 66} ${133 + (i % 4) * 28} h34`} stroke={PALE} strokeOpacity="0.45" strokeWidth="1" />
                </g>
            ))}
            <path d="M50 216 C 200 152, 440 152, 590 212" fill="none" stroke={GOLD} strokeOpacity="0.3" strokeWidth="1.2" />
            <Beam id={id} x={320} w={88} top={40} bottom={330} o={0.5} />
        </Plate>
    ),
    bow: (id) => (
        <Plate id={id} sky={['#150b19', '#26112a', '#0a0510']}>
            <rect y="252" width="640" height="108" fill="#0b0510" />
            {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M${58 + i * 112} 272 q 26 -34 52 0`} fill="none" stroke={PALE} strokeOpacity={0.34 - i * 0.04} strokeWidth="2.4" strokeLinecap="round" />
            ))}
            <path d="M486 272 q 26 -34 52 0" fill="none" stroke="#05020a" strokeWidth="4" />
            <Beam id={id} x={572} w={24} top={126} bottom={272} o={0.6} />
        </Plate>
    ),
    tree: (id) => (
        <Plate id={id} sky={['#1b0d17', '#2f1221', '#0d060c']}>
            <Stars n={16} y={120} />
            <Dunes base={288} />
            <g transform="translate(320 302)">
                <path d="M-9 0 C -13 -50, -6 -86, 0 -120 C 8 -86, 15 -50, 11 0 Z" fill="#0a0409" />
                <circle cx="0" cy="-142" r="64" fill="#0a0409" />
                <circle cx="-46" cy="-118" r="40" fill="#0a0409" />
                <circle cx="48" cy="-116" r="38" fill="#0a0409" />
                <circle cx="0" cy="-144" r="30" fill={PALE} opacity="0.12" />
                <circle cx="8" cy="-168" r="9" fill={PALE} opacity="0.55" />
                <circle cx="-24" cy="-152" r="6" fill={GOLD} opacity="0.45" />
                <circle cx="28" cy="-140" r="5" fill={GOLD} opacity="0.4" />
            </g>
        </Plate>
    ),
    dawn: (id, seed) => (
        <Plate id={id} sky={['#1b1226', '#4b2b31', '#12080c']}>
            <rect y="198" width="640" height="162" fill={`url(#${id}-h)`} />
            <circle cx={300 + (seed % 5) * 12} cy="214" r="150" fill={`url(#${id}-g)`} opacity="0.4" />
            <path d="M0 262 C 160 244, 300 274, 460 254 C 550 244, 600 266, 640 258 L640 360 L0 360 Z" fill="#0a0409" />
            <Beam id={id} x={320} w={38} top={118} bottom={264} o={0.6} />
        </Plate>
    ),
    valley: (id) => (
        <Plate id={id} sky={['#251820', '#4b3428', '#150d10']}>
            <circle cx="470" cy="146" r="44" fill={PALE} opacity="0.32" />
            <circle cx="470" cy="146" r="92" fill={`url(#${id}-g)`} opacity="0.36" />
            <Mountain x={150} y={288} s={0.92} tone="#150b10" />
            <Mountain x={524} y={294} s={0.74} tone="#12090e" />
            <Dunes base={288} tone="#1a0f14" />
        </Plate>
    ),
    years: (id) => (
        <Plate id={id} sky={['#0b0d1e', '#1a1a38', '#08060f']}>
            <Stars n={66} y={280} />
            <circle cx="150" cy="108" r="24" fill={PALE} opacity="0.75" />
            <circle cx="150" cy="108" r="62" fill={`url(#${id}-g)`} opacity="0.32" />
            {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M118 ${152 + i * 34} q 300 ${-26 - i * 6} 404 0`} fill="none" stroke={GOLD} strokeOpacity={0.16 + i * 0.05} strokeWidth="1.2" />
            ))}
        </Plate>
    ),
    ark: (id) => (
        <Plate id={id} sky={['#1a1119', '#34202a', '#0e070c']}>
            <rect y="194" width="640" height="60" fill={`url(#${id}-h)`} opacity="0.6" />
            <Dunes base={282} />
            <Ark x={320} y={274} s={1.15} />
            <Beam id={id} x={320} w={52} top={58} bottom={208} o={0.55} />
        </Plate>
    ),
    flood: (id) => (
        <Plate id={id} sky={['#111822', '#2b2d34', '#0a0c12']}>
            <rect y="178" width="640" height="70" fill={`url(#${id}-h)`} opacity="0.45" />
            <Water id={id} y={212} h={148} />
            <Ark x={300} y={230} s={0.7} />
            <Beam id={id} x={300} w={38} top={38} bottom={212} o={0.45} />
        </Plate>
    ),
    city: (id, seed) => (
        <Plate id={id} sky={['#251b21', '#4b3331', '#150c10']}>
            <circle cx={110 + (seed % 4) * 30} cy="118" r="122" fill={`url(#${id}-g)`} opacity="0.22" />
            <Skyline x={-30} y={302} tone="#120a0f" />
            <Dunes base={302} tone="#1a1014" />
        </Plate>
    ),
    tower: (id) => (
        <Plate id={id} sky={['#2b1f23', '#533730', '#160d10']}>
            <rect y="198" width="640" height="162" fill={`url(#${id}-h)`} opacity="0.4" />
            <g transform="translate(430 304)">
                <rect x="-40" y="-190" width="80" height="190" fill="#100810" />
                <rect x="-54" y="-206" width="108" height="16" fill="#100810" />
                <path d="M-54 -206 L0 -254 L54 -206 Z" fill="#100810" />
            </g>
            <Dunes base={304} tone="#1a1014" />
            <Beam id={id} x={200} w={28} top={128} bottom={304} o={0.5} />
        </Plate>
    ),
    wind: (id) => (
        <Plate id={id} sky={['#3b2b1f', '#6c4b2d', '#1c1109']}>
            <rect y="118" width="640" height="242" fill={`url(#${id}-h)`} opacity="0.7" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <path key={i} d={`M${-40 + i * 10} ${128 + i * 26} q 220 -18 420 -6 t 300 4`} fill="none" stroke={PALE} strokeOpacity={0.15 + i * 0.02} strokeWidth={2 + (i % 3)} strokeLinecap="round" />
            ))}
            <Palm x={140} y={332} s={1.4} tone="#1a0d08" />
            <Palm x={520} y={340} s={1.1} tone="#150a07" />
            <Dunes base={292} tone="#2a1a10" />
        </Plate>
    ),
    cliff: (id, seed) => (
        <Plate id={id} sky={['#2b1518', '#5b2b25', '#160a0c']}>
            <circle cx={470 - (seed % 3) * 40} cy="158" r="120" fill={`url(#${id}-g)`} opacity="0.28" />
            <Cliff side={1} />
            <Cliff side={-1} />
            <Dunes base={302} tone="#1c0e12" />
        </Plate>
    ),
    camel: (id) => (
        <Plate id={id} sky={['#2d1b18', '#5d3525', '#170b0a']}>
            <rect y="198" width="640" height="162" fill={`url(#${id}-h)`} opacity="0.4" />
            <Dunes base={288} tone="#1e1113" />
            <Camel x={410} y={290} s={1.1} />
            <Beam id={id} x={246} w={34} top={88} bottom={290} o={0.55} />
        </Plate>
    ),
    stars: (id) => (
        <Plate id={id} sky={['#0a0a1c', '#171737', '#070510']}>
            <Stars n={86} y={258} />
            <circle cx="118" cy="88" r="5" fill={CREAM} />
            <circle cx="118" cy="88" r="26" fill={`url(#${id}-g)`} opacity="0.65" />
            <circle cx="438" cy="148" r="28" fill={PALE} opacity="0.45" />
            <circle cx="438" cy="148" r="72" fill={`url(#${id}-g)`} opacity="0.35" />
            <path d="M0 300 C 160 282, 300 312, 460 292 C 550 282, 600 304, 640 296 L640 360 L0 360 Z" fill="#08040a" />
        </Plate>
    ),
    idols: (id) => (
        <Plate id={id} sky={['#1d1219', '#3d2429', '#10080c']}>
            <rect y="196" width="640" height="164" fill={`url(#${id}-h)`} opacity="0.35" />
            <Idols x={320} y={318} s={1.05} />
            <Dunes base={318} tone="#170d12" />
            <Beam id={id} x={540} w={30} top={120} bottom={318} o={0.5} />
        </Plate>
    ),
    fire: (id) => (
        <Plate id={id} sky={['#1b0a0d', '#3a1010', '#0d0507']}>
            <Fire id={id} x={320} y={300} s={1.15} />
            <Beam id={id} x={320} w={40} top={30} bottom={300} o={0.55} />
            <path d="M0 322 C 160 306, 300 330, 460 312 C 550 302, 600 320, 640 314 L640 360 L0 360 Z" fill="#080306" />
        </Plate>
    ),
    desert: (id) => (
        <Plate id={id} sky={['#2a1d20', '#584034', '#170f10']}>
            <circle cx="180" cy="140" r="110" fill={`url(#${id}-g)`} opacity="0.3" />
            <Dunes base={270} tone="#221410" />
            <Dunes base={308} tone="#150c0d" />
            <Beam id={id} x={430} w={36} top={96} bottom={296} o={0.5} />
        </Plate>
    ),
    kaaba: (id) => (
        <Plate id={id} sky={['#1c1119', '#3e2028', '#0f070c']}>
            <Stars n={20} y={110} />
            <circle cx="320" cy="196" r="170" fill={`url(#${id}-g)`} opacity="0.28" />
            <Kaaba x={320} y={318} s={1.1} />
            <Dunes base={318} tone="#170d12" />
        </Plate>
    ),
    door: (id) => (
        <Plate id={id} sky={['#1a1018', '#331f27', '#0d060a']}>
            <Door x={320} y={344} s={1} />
            <Beam id={id} x={320} w={44} top={60} bottom={230} o={0.45} />
        </Plate>
    ),
    rain: (id) => (
        <Plate id={id} sky={['#0e1420', '#1e2430', '#080a10']}>
            {Array.from({ length: 40 }, (_, i) => (
                <path key={i} d={`M${(i * 37) % 640} ${(i * 53) % 300} l-6 26`} stroke={PALE} strokeOpacity="0.22" strokeWidth="1.4" />
            ))}
            <path d="M0 300 C 160 282, 300 312, 460 292 C 550 282, 600 304, 640 296 L640 360 L0 360 Z" fill="#080409" />
            <circle cx="320" cy="180" r="130" fill={`url(#${id}-g)`} opacity="0.22" />
        </Plate>
    ),
    well: (id) => (
        <Plate id={id} sky={['#241a1c', '#4a3228', '#140b0d']}>
            <circle cx="480" cy="140" r="120" fill={`url(#${id}-g)`} opacity="0.26" />
            <Well x={320} y={308} s={1.05} />
            <Dunes base={308} tone="#1b1013" />
            <Camel x={520} y={292} s={0.42} />
        </Plate>
    ),
    palace: (id) => (
        <Plate id={id} sky={['#1a1019', '#3a1f28', '#0d060b']}>
            <rect y="240" width="640" height="120" fill={`url(#${id}-h)`} opacity="0.5" />
            <Palace x={320} y={338} s={1} />
            <Beam id={id} x={320} w={60} top={10} bottom={200} o={0.5} />
        </Plate>
    ),
    granary: (id) => (
        <Plate id={id} sky={['#241a1b', '#4b3526', '#150c0d']}>
            <circle cx="120" cy="130" r="120" fill={`url(#${id}-g)`} opacity="0.28" />
            <Granary x={320} y={332} s={1} />
            <Dunes base={332} tone="#1a1012" />
        </Plate>
    ),
    throne: (id) => (
        <Plate id={id} sky={['#1a1018', '#381e26', '#0d060a']}>
            <Throne x={320} y={332} s={1} />
            <Beam id={id} x={320} w={56} top={24} bottom={210} o={0.45} />
            <Dunes base={332} tone="#140b10" />
        </Plate>
    ),
    ashes: (id) => (
        <Plate id={id} sky={['#1a171a', '#33302f', '#0d0b0d']}>
            <rect y="190" width="640" height="170" fill={`url(#${id}-h)`} opacity="0.3" />
            <Ashes x={320} y={322} s={1} />
            <Dunes base={322} tone="#141113" />
            <Beam id={id} x={520} w={28} top={120} bottom={322} o={0.35} />
        </Plate>
    ),
    river: (id) => (
        <Plate id={id} sky={['#1b1420', '#4a2f2c', '#110a0d']}>
            <rect y="180" width="640" height="80" fill={`url(#${id}-h)`} opacity="0.5" />
            <Water id={id} y={236} h={124} />
            <g transform="translate(300 262)">
                <rect x="-16" y="-10" width="32" height="18" rx="3" fill="#0a0409" />
                <path d="M-16 -10 L16 -10" stroke={GOLD} strokeOpacity="0.35" strokeWidth="1.4" />
            </g>
            <Palm x={70} y={240} s={1.1} />
            <Palm x={590} y={246} s={0.95} />
            <Beam id={id} x={300} w={30} top={70} bottom={236} o={0.4} />
        </Plate>
    ),
    sea: (id) => (
        <Plate id={id} sky={['#0d1520', '#1d2a34', '#070a10']}>
            <rect y="170" width="640" height="90" fill={`url(#${id}-h)`} opacity="0.4" />
            <Water id={id} y={210} h={150} />
            <path d="M240 210 C 260 176, 290 160, 320 158 C 350 160, 380 176, 400 210 Z" fill="#08101d" />
            <path d="M244 208 C 264 178, 292 164, 320 162 C 348 164, 376 178, 396 208" fill="none" stroke={PALE} strokeOpacity="0.3" strokeWidth="2" />
            <Beam id={id} x={320} w={40} top={40} bottom={210} o={0.5} />
        </Plate>
    ),
    mountain: (id) => (
        <Plate id={id} sky={['#141019', '#2c1c28', '#0a060c']}>
            <Mountain x={320} y={306} s={1.05} tone="#0d070b" lit />
            <Beam id={id} x={360} w={54} top={30} bottom={190} o={0.7} />
            <Dunes base={306} tone="#140b11" />
        </Plate>
    ),
    mihrab: (id) => (
        <Plate id={id} sky={['#191019', '#35202a', '#0c060a']}>
            <Mihrab x={320} y={340} s={1} />
            <Beam id={id} x={320} w={40} top={40} bottom={250} o={0.5} />
            <rect y="336" width="640" height="24" fill="#0b050b" />
        </Plate>
    ),
    staff: (id) => (
        <Plate id={id} sky={['#1a1418', '#382b28', '#0d090a']}>
            <rect y="220" width="640" height="140" fill={`url(#${id}-h)`} opacity="0.4" />
            <g transform="translate(340 330)">
                <path d="M0 0 L-6 -170" stroke="#0a0508" strokeWidth="9" strokeLinecap="round" />
                <path d="M-6 -170 C 6 -186, 24 -178, 20 -160" fill="none" stroke="#0a0508" strokeWidth="8" strokeLinecap="round" />
            </g>
            <ellipse cx="330" cy="336" rx="90" ry="12" fill="#07040a" />
            <Beam id={id} x={200} w={30} top={110} bottom={336} o={0.45} />
        </Plate>
    ),
    ship: (id) => (
        <Plate id={id} sky={['#0c1220', '#1c2536', '#060810']}>
            <Stars n={26} y={140} />
            <Water id={id} y={244} h={116} />
            <Ship x={320} y={268} s={1.1} />
            <circle cx="150" cy="90" r="26" fill={PALE} opacity="0.5" />
            <circle cx="150" cy="90" r="70" fill={`url(#${id}-g)`} opacity="0.3" />
            <Beam id={id} x={320} w={30} top={70} bottom={244} o={0.4} />
        </Plate>
    ),
    whale: (id) => (
        <Plate id={id} sky={['#050b18', '#0a1730', '#03060f']}>
            {[0, 1, 2, 3].map((i) => (
                <ellipse key={i} cx={200 + i * 90} cy={90 + i * 40} rx="160" ry="40" fill={PALE} opacity="0.05" />
            ))}
            <Whale x={330} y={240} s={1} />
            <Beam id={id} x={330} w={26} top={150} bottom={280} o={0.55} />
        </Plate>
    ),
    plant: (id) => (
        <Plate id={id} sky={['#1a1a20', '#3c3a34', '#0e0d10']}>
            <circle cx="470" cy="170" r="140" fill={`url(#${id}-g)`} opacity="0.3" />
            <rect y="270" width="640" height="90" fill="#12100e" />
            <Plant x={300} y={320} s={1.2} />
            <Beam id={id} x={300} w={32} top={80} bottom={318} o={0.45} />
        </Plate>
    ),
    light: (id) => (
        <Plate id={id} sky={['#191019', '#33202a', '#0b060a']}>
            <Mihrab x={320} y={344} s={1.05} />
            <Beam id={id} x={320} w={70} top={30} bottom={300} o={0.8} />
            <circle cx="320" cy="150" r="70" fill={`url(#${id}-g)`} opacity="0.7" />
        </Plate>
    ),
    cave: (id) => (
        <Plate id={id} sky={['#1d1a18', '#443a30', '#0d0b09']}>
            <Cave x={320} y={352} s={1} />
            <Beam id={id} x={320} w={34} top={120} bottom={300} o={0.45} />
            <Dunes base={340} tone="#100c0a" />
        </Plate>
    ),
    prison: (id) => (
        <Plate id={id} sky={['#0f0d12', '#26222a', '#08070a']}>
            {[-60, -20, 20, 60].map((y) => (
                <rect key={y} y={120 + y} width="640" height="5" fill="#050408" />
            ))}
            <rect x="150" y="70" width="70" height="230" fill="#050408" />
            <rect x="420" y="70" width="70" height="230" fill="#050408" />
            <Beam id={id} x={320} w={34} top={60} bottom={300} o={0.55} />
            <path d="M0 330 C 160 316, 300 338, 460 322 C 550 314, 600 330, 640 324 L640 360 L0 360 Z" fill="#050408" />
        </Plate>
    ),
    palm: (id) => (
        <Plate id={id} sky={['#1a1216', '#43302a', '#0f0a0c']}>
            <circle cx="470" cy="150" r="140" fill={`url(#${id}-g)`} opacity="0.3" />
            <path d="M0 286 C 160 268, 300 300, 460 280 C 550 270, 600 292, 640 284 L640 360 L0 360 Z" fill="#171009" />
            <Palm x={320} y={330} s={2.1} />
            <Beam id={id} x={320} w={30} top={90} bottom={318} o={0.45} />
        </Plate>
    ),
    mushaf: (id) => (
        <Plate id={id} sky={['#1a1218', '#3a2620', '#0e080a']}>
            <circle cx="320" cy="180" r="170" fill={`url(#${id}-g)`} opacity="0.35" />
            <g transform="translate(320 300)">
                <path d="M-150 0 L-140 -34 L0 -18 L140 -34 L150 0 L0 14 Z" fill="#0d0709" />
                <path d="M-140 -34 C -90 -70, -20 -62, 0 -18 C 20 -62, 90 -70, 140 -34" fill="none" stroke={GOLD} strokeOpacity="0.45" strokeWidth="2" />
                <path d="M-118 -40 C -76 -66, -22 -58, 0 -24 C 22 -58, 76 -66, 118 -40" fill="none" stroke={PALE} strokeOpacity="0.3" strokeWidth="1.2" />
            </g>
            <Beam id={id} x={320} w={50} top={60} bottom={266} o={0.5} />
        </Plate>
    ),
    market: (id) => (
        <Plate id={id} sky={['#241a1a', '#4c3628', '#140c0c']}>
            <circle cx="470" cy="130" r="130" fill={`url(#${id}-g)`} opacity="0.3" />
            {[-190, -110, -30, 50, 130, 210].map((x, i) => (
                <g key={x} transform={`translate(${320 + x} 320)`}>
                    <path d="M-42 0 L-42 -70" stroke="#0a0507" strokeWidth="5" />
                    <path d="M-52 -70 L-32 -70 L-26 -104 L-58 -104 Z" fill="#0d0709" />
                    <path d="M-58 -104 L-26 -104" stroke={GOLD} strokeOpacity={0.18 + i * 0.03} strokeWidth="2" />
                </g>
            ))}
            <Dunes base={320} tone="#170e10" />
            <Beam id={id} x={120} w={26} top={120} bottom={320} o={0.35} />
        </Plate>
    ),
};

export function SceneArt({ kind, seed = 0 }: { kind: string; seed?: number }) {
    const raw = React.useId();
    const id = `a${raw.replace(/[^a-zA-Z0-9]/g, '')}`;
    const make = ART[kind] ?? ART.dawn;
    return <span className="qg-plate-frame">{make(id, seed)}</span>;
}
