import "../assets/css/divein.css";
import image from "../assets/images/DOWNLOAD APP 1.webp";
import rectSection from "../assets/images/rectSection.svg";
import diveinmobile from "../assets/images/diveinmobile.svg";
import Lottie from "lottie-react";
import miniAnimation from "../assets/lotties/mini.json";
import readyMobile from "../assets/lotties/readyMobile.json";

function DiveIn() {
  return (
    <>
      <section className="dive-in">
        <div className="dive-in-shape">
          <div className="shape" style={{ position: "relative" }}>
            <img className="shape-bg-desktop" src={rectSection} alt="" />
            <div className="lottie">
              <Lottie animationData={miniAnimation} />
            </div>
            <div className="lottie-mobile">
              <Lottie animationData={readyMobile} />
            </div>
            <div className="shape-text" style={{ position: "relative" }}>
              <img className="shape-bg-mobile" src={diveinmobile} alt="" />

              <h2
                className="bai"
                style={{
                  whiteSpace: "nowrap",
                }}
              >
                Ready to Dive In?
              </h2>
              <span>
                Join Innovatr and start investing in the future of music, art,{" "}
                <br />
                real estate, and IP today.
              </span>
              <button disabled className="filled gray-out">
                Launch the App
              </button>
            </div>
          </div>
        </div>

        <img src={image} alt="" />
      </section>
    </>
  );
}

export default DiveIn;
