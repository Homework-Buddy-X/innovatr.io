import "../../assets/css/tokenization/whatistokenization.css";

import image from "../../assets/images/tokenomics1 1.webp";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import middleAnimation from "../../assets/lotties/middle.json";
import topAnimation from "../../assets/lotties/topMobile.json";
import bottomAnimation from "../../assets/lotties/botMobile.json";

function WhatIsTokenization() {
  const navigate = useNavigate();
  return (
    <>
      <section
        className="what-is-tokenization"
        style={{ position: "relative" }}
      >
        <div className="lottie-middle">
          <Lottie animationData={middleAnimation} loop={true} />
        </div>
        <div className="lottie-top">
          <Lottie animationData={topAnimation} loop={true} />
        </div>
        <div className="lottie-bottom">
          <Lottie animationData={bottomAnimation} loop={true} />
        </div>
        <div className="tokenization-background">
          <div className="what-is-tokenization-left">
            <img src={image} alt="" />
          </div>
          <div className="what-is-tokenization-right">
            <h2 className="bai">What is Tokenization?</h2>
            <p className="colored bai">
              Transforming Creativity into <br /> Investment{" "}
            </p>
            <span>
              Tokenization is the process of converting valuable creative
              assets—such as music, art, real estate, and intellectual property
              (IP)—into digital tokens that represent fractional ownership.{" "}
            </span>{" "}
            <div className="mobile-gap"></div>
            <span>
              {" "}
              At Innovatr, tokenization enables creators to share ownership
              directly with their communities and investors, breaking down
              traditional barriers and allowing wider access to previously
              exclusive assets.
            </span>
            <div className="buttons">
              <button onClick={() => navigate("/about")} className="filled">
                Read More
              </button>
              <button
                onClick={() =>
                  window.open(
                    "https://innovatr.gitbook.io/whitepaper",
                    "_blank",
                  )
                }
                className="gradient-border-button"
              >
                Whitepaper
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhatIsTokenization;
