import { useEffect, useId, useRef, useState } from "react";
import { animate, motion as Motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

const wavePath = "M0 -16 C100 -30 200 -2 300 -16 C400 -30 500 -2 600 -16 L600 180 H0 Z";
const waveLinePath = "M0 -16 C100 -30 200 -2 300 -16 C400 -30 500 -2 600 -16";

const LiquidFill = ({ color, duration, easing, prefersReducedMotion, onComplete, mask }) => {
  const liquid = (
    <g mask={mask ? `url(#${mask})` : undefined}>
      <Motion.g
        initial={{ y: prefersReducedMotion ? "0%" : "125%" }}
        animate={{ y: "0%" }}
        transition={{ duration: prefersReducedMotion ? 0.01 : duration, ease: easing }}
        onAnimationComplete={onComplete}
        style={{ transformBox: "view-box", transformOrigin: "0 0" }}
      >
        <Motion.g
          animate={{ x: [0, -600] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        >
          <path d={wavePath} fill={color} />
          <path d={wavePath} transform="translate(600 0)" fill={color} />
          <path
            d={waveLinePath}
            fill="none"
            stroke="white"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <path
            d={waveLinePath}
            transform="translate(600 0)"
            fill="none"
            stroke="white"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
        </Motion.g>
      </Motion.g>
    </g>
  );

  if (mask) return liquid;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 150"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {liquid}
    </svg>
  );
};

const WaterFillPreloader = ({
  logoSrc = "",
  fillColor = "#f3f3f3",
  logoColor = "#626262",
  backgroundColor = "#000000",
  duration = 4.5,
  easing = "easeInOut",
  logoSize = "clamp(280px, 92vw, 1100px)",
  fadeOutDelay = 450,
  fadeOutDuration = 1.05,
  onFadeStart,
  onComplete,
}) => {
  const maskId = `water-fill-${useId().replace(/:/g, "")}`;
  const prefersReducedMotion = useReducedMotion();
  const [isFadingOut, setIsFadingOut] = useState(false);
  const fadeStarted = useRef(false);
  const fillProgress = useMotionValue(0);
  const progressLabel = useTransform(fillProgress, (value) => `${Math.round(value)}%`);

  const startFadeOut = () => {
    if (fadeStarted.current) return;
    fadeStarted.current = true;
    onFadeStart?.();
    setIsFadingOut(true);
  };

  const beginFadeOut = () => {
    if (fadeStarted.current) return;
    if (prefersReducedMotion) {
      startFadeOut();
      return;
    }

    window.setTimeout(startFadeOut, fadeOutDelay);
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      fillProgress.set(100);
      return undefined;
    }

    const controls = animate(fillProgress, 100, { duration, ease: easing });
    return () => controls.stop();
  }, [duration, easing, fillProgress, prefersReducedMotion]);

  const handleFadeComplete = () => {
    if (isFadingOut) onComplete?.();
  };

  const logoStyle = {
    width: logoSize,
    maxWidth: "92vw",
    aspectRatio: "4 / 1",
  };

  return (
    <Motion.div
      role="status"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : fadeOutDuration,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={handleFadeComplete}
      style={{
        position: "fixed",
        zIndex: 1000,
        inset: 0,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        backgroundColor,
        pointerEvents: "all",
      }}
    >
      <div
        style={{
          display: "flex",
          width: logoSize,
          maxWidth: "92vw",
          flexDirection: "column",
          alignItems: "stretch",
        }}
      >
        {logoSrc ? (
          <div
            style={{
              ...logoStyle,
              position: "relative",
              WebkitMaskImage: `url("${logoSrc}")`,
              maskImage: `url("${logoSrc}")`,
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: logoColor,
              }}
            />
            <LiquidFill
              color={fillColor}
              duration={duration}
              easing={easing}
              prefersReducedMotion={prefersReducedMotion}
              onComplete={beginFadeOut}
            />
          </div>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 600 150"
            style={{ ...logoStyle, overflow: "visible" }}
          >
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="600" height="150">
                <rect width="600" height="150" fill="black" />
                <text
                  x="300"
                  y="116"
                  textAnchor="middle"
                  textLength="580"
                  lengthAdjust="spacingAndGlyphs"
                  fill="white"
                  fontFamily='"Archivo Black", sans-serif'
                  fontSize="108"
                >
                  ARJUN
                </text>
              </mask>
            </defs>
            <text
              x="300"
              y="116"
              textAnchor="middle"
              textLength="580"
              lengthAdjust="spacingAndGlyphs"
              fill={logoColor}
              fontFamily='"Archivo Black", sans-serif'
              fontSize="108"
            >
              ARJUN
            </text>
            <LiquidFill
              color={fillColor}
              duration={duration}
              easing={easing}
              prefersReducedMotion={prefersReducedMotion}
              onComplete={beginFadeOut}
              mask={maskId}
            />
          </svg>
        )}
        <div
          aria-hidden="true"
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "flex-end",
            gap: "0.7em",
            marginTop: "24px",
            color: "#ededed",
            fontFamily: "monospace",
            fontSize: "clamp(12px, 1.6vw, 16px)",
            letterSpacing: "0.04em",
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          <span>Loading..</span>
          <Motion.span>{progressLabel}</Motion.span>
        </div>
      </div>
    </Motion.div>
  );
};

export default WaterFillPreloader;
