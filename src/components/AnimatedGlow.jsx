import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import PropTypes from "prop-types";

const AnimatedGlow = () => {
  const glowRef = useRef(null);

  useGSAP(() => {
    const handleMouseMove = (e) => {
      if (!glowRef.current) return;

      gsap.to(glowRef.current, {
        x: e.clientX - 971.5,
        y: e.clientY - 971.5,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (typeof window !== "undefined" && window.innerWidth <= 768) return null;

  return (
    <svg
      ref={glowRef}
      className="animated-glow"
      width="1943"
      height="1943"
      viewBox="0 0 1943 1943"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
      }}
    >
      <circle
        opacity="0.36"
        cx="971.5"
        cy="971.5"
        r="971.5"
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
          gradientTransform="translate(971.5 971.5) rotate(49.1069) scale(876.348)"
        >
          <stop stopColor="#FFC9B8" />
          <stop offset="1" stopColor="#C0684C" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
};

AnimatedGlow.propTypes = {
  nonGlowComponents: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default AnimatedGlow;
