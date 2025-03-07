import "../assets/css/style.css";
import "../assets/css/responsive.css";

import Footer from "../components/Footer";
import SideElement from "../components/SideElement";
import Navbar from "../components/Navbar";
import Music from "../components/roadmap/Music";
import Phase from "../components/roadmap/Phase";
import DiveIn from "../components/DiveIn";
import NavbarArrow from "../components/navbar-arrow";
import { useState, useRef, useEffect } from "react";

function Roadmap() {
  const glowRef = useRef(null);
  const [isGlowVisible, setIsGlowVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  const nonGlowComponents = ["side-element", "footer", "creatorSec", "roadmap"];

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1208);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (e) => {
      if (glowRef.current) {
        const x = e.clientX;
        const y = e.clientY;

        glowRef.current.style.transform = `translate(${x - 971.5}px, ${
          y - 971.5
        }px)`;

        let isOverGlowComponent = true;

        nonGlowComponents.forEach((className) => {
          const elements = document.querySelectorAll(`.${className}`);
          elements.forEach((element) => {
            if (className === "side-element") {
              // Get the element's dimensions
              const rect = element.getBoundingClientRect();
              const elementHeight = rect.height;
              // Define the middle section (only the middle black part will not glow)
              const middleStart = rect.top + elementHeight * 0.2;
              const middleEnd = rect.top + elementHeight * 0.8;

              // Only disable glow if mouse is in middle section
              if (
                x >= rect.left &&
                x <= rect.right &&
                y >= middleStart &&
                y <= middleEnd
              ) {
                isOverGlowComponent = false;
              }
            } else {
              const rect = element.getBoundingClientRect();
              if (
                x >= rect.left &&
                x <= rect.right &&
                y >= rect.top &&
                y <= rect.bottom
              ) {
                isOverGlowComponent = false;
              }
            }
          });
        });

        setIsGlowVisible(isOverGlowComponent);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDesktop]);

  return (
    <>
      {isDesktop && (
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
            zIndex: 5,
            opacity: isGlowVisible ? 1 : 0,
            transition: "opacity 0.3s ease",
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
      )}
      <div className="wrapper">
        <div className="main-wrapper">
          <SideElement swap={true} empty={false} count={2} />

          <div className="container">
            <Navbar />
            <Music />
            <Phase />
            <DiveIn />
          </div>
          <SideElement swap={false} empty={false} count={2} />
        </div>

        <Footer />
        <NavbarArrow />
      </div>
    </>
  );
}

export default Roadmap;
