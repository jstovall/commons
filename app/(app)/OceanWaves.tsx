"use client";

import { useEffect, useRef } from "react";

export default function OceanWaves() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    function updateScale() {
      const width = svg!.getBoundingClientRect().width;
      // The wave viewBox is 1200 units wide, stretched via
      // preserveAspectRatio="none" to fill whatever the real pixel width
      // is. This ratio is exactly how much horizontal squeeze is being
      // applied at the current screen size.
      const scale = width / 1200;
      svg!.style.setProperty("--ocean-h-scale", String(scale));
    }

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ocean-container">
<svg
  ref={svgRef}
  className="ocean-svg"
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 1200 50"
  preserveAspectRatio="none"
>
        <defs>
          <path id="ocean-wave-1" d="M0,15 C90,-5 140,25 230,10 C320,-5 360,30 470,10 C540,0 570,20 600,15 C700,-5 740,25 830,10 C920,-5 960,30 1070,10 C1140,0 1170,20 1200,15 V100 H0 Z" />
          <path id="ocean-wave-2" d="M0,28 C80,10 120,38 210,18 C280,2 330,40 420,15 C490,2 530,35 600,28 C680,10 720,38 810,18 C880,2 930,40 1020,15 C1090,2 1130,35 1200,28 V100 H0 Z" />
          <path id="ocean-wave-3" d="M0,20 C110,0 130,35 220,22 C300,10 350,-2 460,15 C520,28 570,8 600,20 C710,0 730,35 820,22 C900,10 950,-2 1060,15 C1120,28 1170,8 1200,20 V100 H0 Z" />
          <path id="ocean-wave-4" d="M0,32 C90,12 120,42 230,22 C310,5 370,38 470,15 C530,2 570,35 600,32 C690,12 720,42 830,22 C910,5 970,38 1070,15 C1130,2 1170,35 1200,32 V100 H0 Z" />
          <path id="ocean-wave-5" d="M0,24 C80,2 120,35 210,8 C300,-8 350,30 460,5 C520,-4 570,28 600,24 C680,2 720,35 810,8 C900,-8 950,30 1060,5 C1120,-4 1170,28 1200,24 V100 H0 Z" />
        </defs>

        <g className="wave-group wave-layer-1">
          <use href="#ocean-wave-1" y="0" fill="rgba(223, 218, 203, 0.25)" />
        </g>
  
  <g className="whale-drift"> 
  <g transform="translate(341.8, 10) scale(0.15)">
<g className="critter-counter-scale">
<g className="whale-breach">

    {/* Main body */}
    <path
      className="orca-body"
      fill="#111820"
      d="M 42 225 C 29 206 103 154 171 137 C 248 116 316 108 354 103 C 365 101 371 91 386 73 C 423 32 422 33 445 18 C 470 13 466 22 463 66 C 463 69 448 106 484 125 C 545 141 608 153 672 163 C 716 168 719 168 744 167 C 781 157 780 157 805 150 C 822 147 822 152 827 165 C 816 175 808 178 797 187 C 770 206 773 208 771 220 C 782 234 788 245 801 262 C 839 290 780 299 758 278 C 717 234 697 231 669 227 C 612 220 552 214 502 226 C 455 234 420 258 358 258 C 299 261 248 250 182 252 C 147 247 66 268 42 225 Z"
    />
    {/* Near pectoral fin */}
    <path
      className="orca-pectoral-fin"
      fill="#111820"
      d="
M 314 258 C 335 284 338 278 343 306 C 342 320 341 320 328 329 C 283 332 269 310 248 253 Z
      "
    />

    {/* Far pectoral fin */}
    <path
      className="orca-pectoral-fin-far"
      fill="#111820"
      d="
M 182 252 C 192 276 205 307 225 318 C 246 330 261 315 251 289 C 241 267 228 253 226 252 Z
      "
    />
    {/* White lower jaw and belly */}
    <path
      className="orca-belly"
      fill="#FFFFFF"
      d="
M 48 229 C 79 210 115 193 145 190 C 187 193 189 193 211 216 C 221 233 268 246 257 252 C 147 241 89 261 57 237 Z
      "
    />

    {/* White eye patch */}
    <path
      className="orca-eye-patch"
      fill="#FFFFFF"
      d="
M 108 168 C 119 151 154 144 178 151 C 195 156 191 172 173 180 C 150 190 107 182 108 168 Z
      "
    />
    {/* White side marking */}
    <path
      className="orca-side-patch"
      fill="#FFFFFF"
      d="
M 275 231 C 256 192 371 224 387 225 C 427 230 451 214 488 210 C 518 206 536 217 532 219 C 516 222 496 224 477 230 C 415 245 410 260 319 255 C 300 252 290 244 275 231 Z
      "
    />

  </g>
  </g>
</g>
</g>
 
        <g className="wave-group wave-layer-2">
          <use href="#ocean-wave-2" y="5" fill="rgba(223, 218, 203, 0.45)" />
        </g>
  <g className="sub-drift">        
<g className="critter-counter-scale">
  <g className="sail-boat" transform="matrix(1, 0, 0, 1, -545.308785, 34.401627)">
  <path
    d="M 621.802 34.373 L 631.802 24.101 L 631.802 34.101 L 621.802 34.373 Z"
    fill="#D3A22C"
    stroke="#6d5c09"
    strokeWidth="1"
  />
  <rect
    x="576.443"
    y="37.468"
    width="49.86"
    height="3.643"
    rx="3"
    fill="#D3A22C"
    stroke="#6d5c09"
    strokeWidth="1"
  />
  <ellipse cx="600" cy="29.54" rx="26" ry="8.54" fill="#D3A22C" stroke="#6d5c09" strokeWidth="0.5" />
  <rect
    x="586.696"
    y="17"
    width="24.779"
    height="5.525"
    rx="3"
    fill="#D3A22C"
    stroke="#6d5c09"
    strokeWidth="1"
  />
  <circle cx="600" cy="28" r="3" fill="#EFE6CE" stroke="#6d5c09" strokeWidth="1" />
  <line x1="599" y1="17" x2="599" y2="7.1" stroke="#6d5c09" strokeWidth="2" />
  <line x1="599" y1="7.5" x2="604" y2="7.5" stroke="#6d5c09" strokeWidth="2" />
  <circle cx="608" cy="28" r="3" fill="#EFE6CE" stroke="#6d5c09" strokeWidth="1" />
  <circle cx="592" cy="28" r="3" fill="#EFE6CE" stroke="#6d5c09" strokeWidth="1" />
  <line
    x1="577.376"
    y1="33.903"
    x2="632.256"
    y2="33.903"
    stroke="#6d5c09"
    strokeWidth="2"
    style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
  />
  <circle
    cx="578.05"
    cy="28.596"
    r="3"
    fill="#EFE6CE"
    stroke="#6d5c09"
    strokeWidth="0.5"
    style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
    transform="matrix(0.14102, 1.141777, -1.978071, 0.522884, 1.944932, -0.415374)"
  />
</g>
</g>
</g>

        <g className="wave-group wave-layer-3">
          <use href="#ocean-wave-3" y="10" fill="rgba(223, 218, 203, 0.65)" />
        </g>
        <g className="wave-group wave-layer-4">
          <use href="#ocean-wave-4" y="15" fill="rgba(223, 218, 203, 0.85)" />
        </g>
        <g className="wave-group wave-layer-5">
          <use href="#ocean-wave-5" y="20" fill="#DFDACB" />
        </g>

      </svg>
    </div>
  );
}