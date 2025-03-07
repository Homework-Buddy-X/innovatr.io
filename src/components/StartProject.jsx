import "../assets/css/startproject.css";
import image from "../assets/images/mainImage 1.webp";
import imageTwo from "../assets/images/Mask group.webp";
import image3 from "../assets/images/Mask group(5).webp";
import { useNavigate } from "react-router-dom";
function StartProject() {
  const navigate = useNavigate();
  return (
    <>
      <section className="start-project-main">
        {/* <svg
          className="bgcircle-home-top"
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
        <img className="absolute-mobile" src={image3} alt="" />

        <div className="start-project-image-holder">
          <div className="images">
            <img className="absolute" src={imageTwo} alt="" />

            <img className="imageOne" src={image} alt="" />
          </div>
        </div>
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
      </section>
    </>
  );
}

export default StartProject;
