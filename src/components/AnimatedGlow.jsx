import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import PropTypes from "prop-types";

const AnimatedGlow = ({ size = 1166 }) => {
  const glowRef = useRef(null);
  const centerPoint = size / 2;
  const radius = size / 2;
  const gradientScale = radius * 0.9; // Maintaining the same ratio as before

  useGSAP(() => {
    const handleMouseMove = (e) => {
      if (!glowRef.current) return;

      gsap.to(glowRef.current, {
        x: e.clientX - centerPoint,
        y: e.clientY - centerPoint,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [centerPoint]);

  if (typeof window !== "undefined" && window.innerWidth <= 768) return null;

  return (
    <svg
      ref={glowRef}
      className="animated-glow"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <circle
        opacity="0.36"
        cx={centerPoint}
        cy={centerPoint}
        r={radius}
        fill="url(#paint0_radial_381_4282)"
        fillOpacity="0.38"
      />
      <defs>
        <radialGradient
          id="paint0_radial_381_4282"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform={`translate(${centerPoint} ${centerPoint}) rotate(49.1069) scale(${gradientScale})`}
        >
          <stop stopColor="#FFC9B8" />
          <stop offset="1" stopColor="#C0684C" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
};

AnimatedGlow.propTypes = {
  size: PropTypes.number,
};

export default AnimatedGlow;
