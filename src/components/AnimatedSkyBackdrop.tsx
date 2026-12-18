export function AnimatedSkyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle radial glow matching SciPlora twilight banner */}
      <div
        className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7E22CE 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-12 right-1/6 h-[440px] w-[440px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }}
      />

      {/* Twinkling starfield & constellation SVG layer */}
      <svg
        className="absolute inset-0 h-full w-full opacity-80"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Constellation lines */}
        <g stroke="#F6C945" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="3 4">
          <polyline points="120,120 175,95 235,140 285,105" fill="none" />
          <polyline points="1160,115 1230,90 1280,155 1345,130" fill="none" />
          <polyline points="920,610 985,575 1040,620" fill="none" />
        </g>

        {/* Twinkling four-point & round stars */}
        <g className="animate-twinkle" style={{ transformOrigin: '140px 100px' }}>
          <path d="M120 108 L123 117 L132 120 L123 123 L120 132 L117 123 L108 120 L117 117 Z" fill="#FACC15" />
          <circle cx="285" cy="105" r="3" fill="#38BDF8" />
          <circle cx="520" cy="78" r="2.5" fill="#FACC15" />
        </g>

        <g className="animate-twinkle" style={{ animationDelay: '1.2s', transformOrigin: '1250px 120px' }}>
          <path d="M1230 78 L1233 87 L1242 90 L1233 93 L1230 102 L1227 93 L1218 90 L1227 87 Z" fill="#FACC15" />
          <circle cx="1345" cy="130" r="3.5" fill="#F472B6" />
          <circle cx="1065" cy="195" r="2.5" fill="#38BDF8" />
        </g>

        <g className="animate-twinkle" style={{ animationDelay: '2.1s' }}>
          <circle cx="72" cy="360" r="2.5" fill="#FACC15" />
          <circle cx="445" cy="540" r="3" fill="#2DD4BF" />
          <circle cx="1370" cy="430" r="3" fill="#FACC15" />
          <path d="M88 575 L91 583 L99 586 L91 589 L88 597 L85 589 L77 586 L85 583 Z" fill="#38BDF8" />
        </g>

        {/* Floating pastel ringed planet (top-right) */}
        <g className="animate-float-slow" style={{ transformOrigin: '1320px 230px' }}>
          <circle cx="1320" cy="230" r="28" fill="#A855F7" fillOpacity="0.28" stroke="#C084FC" strokeWidth="1.5" />
          <ellipse
            cx="1320"
            cy="230"
            rx="46"
            ry="11"
            transform="rotate(-18 1320 230)"
            fill="none"
            stroke="#F6C945"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
        </g>

        {/* Floating cyan planet (left) */}
        <g className="animate-float-reverse" style={{ transformOrigin: '96px 260px' }}>
          <circle cx="96" cy="260" r="20" fill="#0EA5E9" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="96"
            cy="260"
            rx="33"
            ry="8"
            transform="rotate(14 96 260)"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
        </g>

        {/* Rising science bubbles */}
        <g className="animate-bubble-rise">
          <circle cx="640" cy="640" r="9" fill="#38BDF8" fillOpacity="0.14" stroke="#7DD3FC" strokeOpacity="0.45" />
          <circle cx="662" cy="612" r="5" fill="#F472B6" fillOpacity="0.16" stroke="#F9A8D4" strokeOpacity="0.45" />
        </g>
        <g className="animate-bubble-rise" style={{ animationDelay: '2.8s' }}>
          <circle cx="1140" cy="660" r="11" fill="#2DD4BF" fillOpacity="0.14" stroke="#5EEAD4" strokeOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
