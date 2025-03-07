import { useRef, useEffect, useState } from "react";
import "../assets/css/style.css";
import "../assets/css/responsive.css";
import "../assets/css/mobile.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SideElement from "../components/SideElement";
import StartProject from "../components/StartProject";
import Built from "../components/Built";
import Revolutionizing from "../components/Revolutionizing";
import Creator from "../components/Creator";
import Platform from "../components/Platform";
import Roadmap from "../components/Roadmap";
import Divein from "../components/DiveIn";
import NavbarArrow from "../components/navbar-arrow";

function HomePage() {
  const glowRef = useRef(null);
  const [isGlowVisible, setIsGlowVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  const [currentPos, setCurrentPos] = useState({ x: 0, y: 0 });

  const targetPosRef = useRef({ x: 0, y: 0 });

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
      const x = e.clientX;
      const y = e.clientY;

      targetPosRef.current = { x: x - 971.5, y: y - 971.5 };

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
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDesktop]);

  useEffect(() => {
    if (!isDesktop) return;

    let animationFrameId;

    const updatePosition = () => {
      setCurrentPos((prevPos) => {
        const easing = 0.1;
        const dx = (targetPosRef.current.x - prevPos.x) * easing;
        const dy = (targetPosRef.current.y - prevPos.y) * easing;

        return {
          x: prevPos.x + dx,
          y: prevPos.y + dy,
        };
      });

      animationFrameId = requestAnimationFrame(updatePosition);
    };

    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDesktop]);

  useEffect(() => {
    if (glowRef.current) {
      glowRef.current.style.transform = `translate(${currentPos.x}px, ${currentPos.y}px)`;
    }
  }, [currentPos]);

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
          <SideElement swap={true} empty={false} className="side-element" />
          <div className="container">
            <Navbar />
            <StartProject />
            <Revolutionizing />
            <Built />
          </div>
          <SideElement swap={false} empty={false} className="side-element" />
        </div>
        <Creator />
        <Platform />
        <Roadmap />
        <Divein />
        <Footer className="footer" />
        <NavbarArrow />
      </div>
    </>
  );
}

export default HomePage;
