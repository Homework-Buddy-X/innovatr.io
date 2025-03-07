import "../assets/css/built.css";
import image from "../assets/images/Subtract.webp";
import image1 from "../assets/images/Subtract(1).webp";
import image2 from "../assets/images/Subtract(2).webp";
import { useNavigate } from "react-router-dom";

function Built() {
  const navigate = useNavigate();
  return (
    <>
      <section className="built">
        {/* <svg
          className="bgcircle"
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
        </svg> */}
        <h2 className="bai">
          Built for Visionaries, <br />
          Backed by Communities
        </h2>

        <div className="built-items-cont">
          <div className="built-item">
            <img src={image} alt="" />
            <div className="built-text">
              <p>Artist & Musicians</p>
              <span>Fund albums, concerts, and exclusive content..</span>
            </div>
            <button
              onClick={() => navigate("/contact")}
              className="gradient-border-button"
            >
              Start Project
            </button>
          </div>

          <div className="built-item">
            <img src={image1} alt="" />

            <div className="built-text">
              <p>Creators & Innovators</p>
              <span>Turn ideas into reality through tokenized ownership.</span>
            </div>
            <button
              onClick={() => navigate("/contact")}
              className="gradient-border-button"
            >
              Start Project
            </button>
          </div>
          <div className="built-item">
            <img src={image2} alt="" />
            <div className="built-text">
              <p>Investors & Fans</p>
              <span>
                Be part of something bigger—own a stake in creativity.
              </span>
            </div>

            <button
              onClick={() => navigate("/contact")}
              className="gradient-border-button"
            >
              Start Project
            </button>
          </div>
        </div>
        <div className="buttons">
          <button onClick={() => navigate("/contact")} className="filled">
            <span>Start Project</span>
          </button>
          <button className="gradient-border-button ">
            <span>Tokenomics</span>
          </button>
        </div>
      </section>
    </>
  );
}

export default Built;
