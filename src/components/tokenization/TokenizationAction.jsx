import "../../assets/css/tokenization/tokenizeaction.css";

import image from "../../assets/images/image 33.webp";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import middleAnimation from "../../assets/lotties/middle.json";
import topAnimation from "../../assets/lotties/topMobile.json";
import bottomAnimation from "../../assets/lotties/botMobile.json";

function TokenizationAction() {
  const navigate = useNavigate();
  return (
    <>
      <section className="action-tokenization">
        <div
          className="tokenization-background"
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
          <div className="action-tokenization-left">
            <img src={image} alt="" />
          </div>
          <div className="action-tokenization-right">
            <h2 className="bai">Tokenization in Action</h2>
            <p className="colored bai">
              A New Era of Ownership <br />
              Across Industries
            </p>

            <span>
              {" "}
              <strong>Music</strong> <br /> Tokenize albums and royalties,
              allowing fans to own a part of the artist’s success.
            </span>
            <span>
              {" "}
              <strong>Art</strong> <br />
              Own shares of valuable artworks, providing accessible investment
              opportunities in the art world.
            </span>
            <span>
              {" "}
              <strong>Real Estate</strong> <br />
              Tokenize properties and offer fractional ownership to a global
              audience, opening the doors to real estate investments.
            </span>
            <span>
              {" "}
              <strong>Intellectual Property</strong> <br />
              Invest in patents, trademarks, and other IP assets, enabling a new
              way to monetize and invest in intellectual property.
            </span>

            <div className="buttons">
              <button
                onClick={() => navigate("/contact")}
                className="filled gray-out"
              >
                Launch App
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

export default TokenizationAction;
