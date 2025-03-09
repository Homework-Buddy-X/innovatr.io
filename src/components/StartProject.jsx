import "../assets/css/startproject.css";
import bottom from "../assets/images/hero-image/bottom.webp";
import circle from "../assets/images/hero-image/circle.webp";
import icarus from "../assets/images/hero-image/icarus.webp";
import leftwing from "../assets/images/hero-image/leftwing.webp";
import marbleMoon from "../assets/images/hero-image/marbleMoon.webp";
import moon from "../assets/images/hero-image/moon.webp";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Animation configuration
const ANIMATION_CONFIG = {
  distance: 20,
  ease: "none",
  scrollTrigger: {
    start: "top-=200 top",
    end: "bottom center",
    scrub: true,
  },
};

function StartProject() {
  const navigate = useNavigate();
  const marbleMoonRef = useRef(null);
  const icarusRef = useRef(null);
  const leftWingRef = useRef(null);
  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  // Element-specific animations with their refs
  const ELEMENT_ANIMATIONS = [
    {
      ref: marbleMoonRef,
      animateTo: {
        x: 0,
        y: -ANIMATION_CONFIG.distance,
      },
    },
    {
      ref: icarusRef,
      animateTo: {
        x: ANIMATION_CONFIG.distance,
        y: -ANIMATION_CONFIG.distance,
      },
    },
    {
      ref: leftWingRef,
      animateTo: {
        x: -ANIMATION_CONFIG.distance,
        y: ANIMATION_CONFIG.distance,
      },
    },
    {
      ref: bottomRef,
      animateTo: {
        x: 0,
        y: ANIMATION_CONFIG.distance,
      },
    },
  ];

  useGSAP(
    () => {
      let mm = gsap.matchMedia();
      // Create animations for each element
      ELEMENT_ANIMATIONS.forEach((element) => {
        mm.add("(min-width: 440px)", () => {
          gsap.to(element.ref.current, {
            x: element.animateTo.x,
            y: element.animateTo.y,
            ease: ANIMATION_CONFIG.ease,
            scrollTrigger: {
              ...ANIMATION_CONFIG.scrollTrigger,
              trigger: containerRef.current,
            },
          });
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <>
      <section ref={containerRef} className="start-project-main">
        <div className="start-project-text-left">
          <span className="colored bai">Own a Piece of the Future</span>

          <h2 className="bai">
            Empowering <br /> Creativity Through <br /> Blockchain
          </h2>
          <span className="start-project-span">
            Join a global movement where creators and communities <br />
            come together to fund, invest, and thrive.
          </span>
          <div className="buttons">
            <button onClick={() => navigate("/contact")} className="filled">
              <span>Start Project</span>
            </button>
            <button
              onClick={() => navigate("/tokenization")}
              className="gradient-border-button "
            >
              <span>Tokenomics</span>
            </button>
          </div>
        </div>
        <div className="images absolute-mobile">
          <img src={circle} alt="Circle" className="circle" />
          <div className="moon-before gradient-circle" />
          <img src={moon} alt="Moon" className="moon" />
          <img
            ref={marbleMoonRef}
            src={marbleMoon}
            alt="Marble Moon"
            className="marble-moon"
          />
          <img ref={bottomRef} src={bottom} alt="Bottom" className="bottom" />
          <img
            ref={leftWingRef}
            src={leftwing}
            alt="Left Wing"
            className="left-wing"
          />
          <img ref={icarusRef} src={icarus} alt="Icarus" className="icarus" />
        </div>
      </section>
    </>
  );
}

export default StartProject;
