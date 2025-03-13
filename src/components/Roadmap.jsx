import "../assets/css/roadmap.css";
import image from "../assets/images/roadmap.svg";
import imagetwo from "../assets/images/Mask group(3).webp";

import imagethree from "../assets/images/roadmapsecodn.svg";
import imagefour from "../assets/images/Mask group(4).webp";
import { useNavigate } from "react-router-dom";
import topAnimation from "../assets/lotties/topMobile.json";
import bottomAnimation from "../assets/lotties/botMobile.json";
import Lottie from "lottie-react";
function Roadmap() {
  const navigate = useNavigate();
  return (
    <>
      <section className="roadmap" style={{ position: "relative" }}>
        <div className="lottie-top">
          <Lottie animationData={topAnimation} loop={true} />
        </div>
        <div className="lottie-bottom">
          <Lottie animationData={bottomAnimation} loop={true} />
        </div>
        <img className="first-bck" src={image} alt="" />
        <img className=" second-bck" src={imagethree} alt="" />
        <img className="roadmap-bck roadmap-first " src={imagetwo} alt="" />
        <img className="roadmap-bck roadmap-second" src={imagefour} alt="" />

        <div className="roadmap-text">
          <div className="roadmap-top">
            <h2 className="bai">Token Distribution</h2>

            <span>
              The VATR token allocation is designer to support long- <br /> term
              growth, community involvement, and project <br /> sustainability.
              <div>
                <br />
              </div>
              Team allocation ensures responsible project <br />
              management, while the strategic reserve enables <br />
              partnerships and ecosystem development. A <br />
              substantial portion is dedicated to staking, reward <br />
              pools, and airdrops, fostering community participation <br />
              and incentivizing engagement.
            </span>
            <ul>
              <li>
                <p className="bai">45%</p>
                <p className="bai">•</p>
                <p className="bai">Staking, Reward Pool, Airdrops</p>
              </li>
              <li>
                <p className="bai">20%</p>
                <p className="bai">•</p>
                <p className="bai">Team Allocation</p>
              </li>
              <li>
                <p className="bai">20%</p>
                <p className="bai">•</p>
                <p className="bai">Strategic Reserve</p>
              </li>
              <li>
                <p className="bai">10%</p>
                <p className="bai">•</p>
                <p className="bai">Liquidity</p>
              </li>
              <li>
                <p className="bai">5%</p>
                <p className="bai">•</p>
                <p className="bai">Investors</p>
              </li>
            </ul>

            <div className="buttons">
              <button
                onClick={() =>
                  window.open(
                    "https://innovatr.gitbook.io/whitepaper",
                    "_blank",
                  )
                }
                className="filled"
              >
                Docs
              </button>
              <button
                onClick={() => navigate("/tokenization")}
                className="gradient-border-button"
              >
                Tokenomics
              </button>
            </div>
          </div>
          <div className="roadmap-bottom">
            <h2 className="bai">Roadmap</h2>

            <span>
              Explore the exciting phases that will shape Innovatr’s <br />
              future—from tokenizing creative assets to global <br />
              expansion and industry leadership.
              <div>
                <br />
              </div>
              Check out our roadmap to see how we’re building a <br />
              decentralized creative ecosystem for music, art, real <br />
              estate, and IP.
            </span>

            <p className="colored">We’re currently in Phase I:</p>

            <h3>
              Foundation and <br />
              Platform Development
            </h3>

            <span>
              Laying the groundwork with the Innovatr Token launch, <br />
              smart contract development, and the MVP launch.
            </span>

            <div className="buttons">
              <button onClick={() => navigate("/roadmap")} className="filled">
                Full Roadmap
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Roadmap;
