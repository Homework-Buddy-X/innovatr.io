import "../assets/css/platform.css";
import image1 from "../assets/images/platform/1.webp";
import image2 from "../assets/images/platform/2.webp";
import PropTypes from "prop-types";
import { useState, useEffect, useRef } from "react";
import icon1 from "../assets/images/platform/icon1.svg";
import icon2 from "../assets/images/platform/icon2.svg";
import icon3 from "../assets/images/platform/icon3.svg";
import icon4 from "../assets/images/platform/icon4.svg";
import Lottie from "lottie-react";
import leftAnimation from "../assets/lotties/left.json";
import rightAnimation from "../assets/lotties/right.json";

function DelayedLottie({ animationData, delay }) {
  const lottieRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      lottieRef.current?.play();
    }, delay * 1000);
  }, [delay]);

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      loop={true}
      autoplay={false}
    />
  );
}

DelayedLottie.propTypes = {
  animationData: PropTypes.object.isRequired,
  delay: PropTypes.number.isRequired,
};

function Platform() {
  const [activeButtonIndex, setActiveButtonIndex] = useState(0);
  const [isImageChanging, setIsImageChanging] = useState(false);

  const platformButtons = [
    {
      icon: icon1,
      title: "Invest in Music",
      description: "Buy and trade tokens while supporting creators.",
      image: image1,
      disabled: false,
    },
    {
      icon: icon2,
      title: "Stake and Earn",
      description: "Stake your tokens to earn rewards and support artists.",
      image: image2,
      disabled: false,
    },
    {
      icon: icon3,
      title: "Tokenize Music",
      description: "Transform your music into digital assets.",
      image: image1,
      disabled: true,
    },
    {
      icon: icon4,
      title: "Track Earnings",
      description: "Monitor your revenue streams in real-time.",
      image: image2,
      disabled: true,
    },
  ];

  const platformButtonsFiltered = platformButtons.filter(
    (button) => !button.disabled,
  );

  const handleButtonClick = (index) => {
    if (activeButtonIndex === index || platformButtons[index].disabled) {
      return;
    }
    setIsImageChanging(true);
    setTimeout(() => {
      setActiveButtonIndex(index);
      setTimeout(() => {
        setIsImageChanging(false);
      }, 100);
    }, 300);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        isolation: "isolate",
      }}
    >
      <div
        className="gradient-circle"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "1500px",
          height: "1500px",
          zIndex: "-1",
        }}
      />
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          width: "1000px",
          height: "1000px",
          position: "absolute",
          top: "50%",
          transform: "translate(-20%, -50%)",
          borderRadius: "1000px",
          filter: "blur(150px)",
          willChange: "transform",
          zIndex: "-1",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          transform: "translateX(-80%) translateY(-20%)",
          pointerEvents: "none",
          zIndex: -2,
        }}
      >
        <Lottie animationData={leftAnimation} loop={true} />
      </div>
      {[
        { translateY: "-15%", translateX: "0%", delay: 0 },
        { translateY: "-15%", translateX: "40%", delay: 0.3 },
        { translateY: "-15%", translateX: "10%", delay: 0.15 },
      ].map((transform, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            right: 0,
            transform: `translateY(${transform.translateY}) translateX(${transform.translateX})`,
            pointerEvents: "none",
            zIndex: -2,
          }}
          className="right-lotties"
        >
          <DelayedLottie
            animationData={rightAnimation}
            delay={transform.delay}
          />
        </div>
      ))}

      <div className="platform-container container">
        <section className="platform">
          <div className="platform-content">
            <div className="platform-header">
              <h1 className="bai">
                Build, Earn, and Support with Innovatr&apos;s Platform
              </h1>
              <p>
                Revolutionize the way you interact with music by investing in
                tokenized assets. Earn staking rewards, monitor your holdings,
                and be part of a new era where music meets finance.
              </p>
            </div>

            <div className="platform-main">
              <div className="platform-items">
                {platformButtons.map((button, index) => (
                  <PlatformButton
                    key={index}
                    icon={button.icon}
                    title={button.title}
                    description={button.description}
                    isActive={activeButtonIndex === index}
                    onClick={() => handleButtonClick(index)}
                    disabled={button.disabled}
                  />
                ))}
              </div>

              <div className="platform-screenshots">
                {platformButtonsFiltered
                  .filter((button) => !button.disabled)
                  .map((button, index) => {
                    const relativePosition =
                      (index -
                        activeButtonIndex +
                        platformButtonsFiltered.length) %
                      platformButtonsFiltered.length;

                    return (
                      <img
                        key={index}
                        src={button.image}
                        alt={`Platform ${button.title}`}
                        style={{
                          width: "100%",
                          height: "100%",
                          position: "absolute",
                          transition: "all 0.5s ease-in-out",
                          transform:
                            relativePosition === 0
                              ? "translateX(0%) translateY(0%)"
                              : isImageChanging && relativePosition === 0
                                ? "translateX(0%) translateY(-20%)"
                                : `translateX(${relativePosition * 20}%) translateY(-${relativePosition * 30}%)`,
                          zIndex:
                            platformButtonsFiltered.length - relativePosition,
                          opacity: relativePosition === 0 ? 1 : 0.75,
                        }}
                      />
                    );
                  })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Platform;
const PlatformButton = ({
  icon,
  title,
  description,
  isActive,
  onClick,
  disabled,
}) => {
  return (
    <button
      className={`platform-item ${isActive ? "active" : ""} ${disabled ? "disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      <img
        src={icon}
        alt={title}
        className="platform-icon"
        style={{
          filter: isActive ? "none" : "grayscale(100%)",
        }}
      />
      <div className="platform-item-content">
        <p className="bai">{title}</p>
        {isActive && (
          <div className="platform-item-description">
            <span>{description}</span>
          </div>
        )}
      </div>
    </button>
  );
};

PlatformButton.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};
