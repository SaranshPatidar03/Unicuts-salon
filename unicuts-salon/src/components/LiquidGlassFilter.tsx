/*
 * Hidden SVG displacement filter powering subtle Optical Liquid Glass refraction
 * (.nimbus-nav__refract) on desktop Chromium browsers only.
 * Mobile devices and non-Chromium browsers automatically fall back to
 * lightweight CSS backdrop-filter blur() + saturate() rules.
 */
export default function LiquidGlassFilter() {
  return (
    <svg
      width="1"
      height="1"
      className="pointer-events-none fixed left-0 top-0 opacity-0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter
          id="nimbus-refract"
          x="-15%"
          y="-15%"
          width="130%"
          height="130%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.012"
            numOctaves="2"
            seed="7"
            result="nimbusNoise"
          />
          <feGaussianBlur
            in="nimbusNoise"
            stdDeviation="3"
            result="nimbusSmooth"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="nimbusSmooth"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
