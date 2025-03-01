import "../assets/css/platform.css";
import icon from "../assets/images/Group 59.svg";
import image from "../assets/images/Rectangle 27.png";
import imagebck from "../assets/images/Group 69.svg";

import icon1 from "../assets/images/_Layer_(1).svg";

import icon2 from "../assets/images/Group 60.svg";

import icon3 from "../assets/images/_Layer_(2).svg";

function Platform() {
  return (
    <>
      <div className="platform-container">
        <svg
          className="bgcircle-sec"
          width="1943"
          height="1943"
          viewBox="0 0 1943 1943"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            opacity="0.36"
            cx="971.5"
            cy="971.5"
            r="971.5"
            fill="url(#paint0_radial_381_4282)"
            fill-opacity="0.38"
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
              <stop stop-color="#FFC9B8" />
              <stop offset="1" stop-color="#C0684C" stop-opacity="0" />
            </radialGradient>
          </defs>
        </svg>
        <section className="platform">
          <div className="platform-left">
            {" "}
            <h2 className="bai">
              Build, Earn, and Support
              <br />
              with Innovatr’s Platform{" "}
            </h2>
            <div className="platform-card">
              <div className="platform-card-left">
                <img src={icon} alt="" />
              </div>
              <div className="platform-card-right">
                <p className="bai">Stake and Earn</p>
                <span>
                  Stake your $VATR tokens to support <br /> artists and earn
                  rewards.
                </span>
                <span className="colored-platform">Learn More</span>
              </div>
            </div>
            <div className="platform-items">
              <div className="platform-item">
                {" "}
                <img src={icon1} alt="" />
                <p className="bai">Tokenize Music</p>
              </div>
              <div className="platform-item">
                {" "}
                <img src={icon2} alt="" />
                <p className="bai">Track Earnings</p>
              </div>

              <div className="platform-item">
                {" "}
                <img src={icon3} alt="" />
                <p className="bai">Invest in Music</p>
              </div>
            </div>
          </div>

          <div className="platform-right">
            <img className="back" src={imagebck} alt="" />

            <img className="front" src={image} alt="" />
          </div>

          <h2 className="mobile-text bai">
            Build, Earn, and <br /> Support with <br /> Innovatr’s Platform{" "}
          </h2>
        </section>
      </div>
    </>
  );
}

export default Platform;
