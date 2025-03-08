import "../assets/css/startproject.css";
import bottom from "../assets/images/hero-image/bottom.webp";
import circle from "../assets/images/hero-image/circle.webp";
import icarus from "../assets/images/hero-image/icarus.webp";
import leftwing from "../assets/images/hero-image/leftwing.webp";
import marbleMoon from "../assets/images/hero-image/marbleMoon.webp";
import moon from "../assets/images/hero-image/moon.webp";

import { useNavigate } from "react-router-dom";
function StartProject() {
  const navigate = useNavigate();
  return (
    <>
      <section className="start-project-main">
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
        <div className="images">
          <img src={circle} alt="Circle" className="circle" />
          <img src={moon} alt="Moon" className="moon" />
          <img src={marbleMoon} alt="Marble Moon" className="marble-moon" />
          <img src={bottom} alt="Bottom" className="bottom" />
          <img src={leftwing} alt="Left Wing" className="left-wing" />
          <img src={icarus} alt="Icarus" className="icarus" />
        </div>
      </section>
    </>
  );
}

export default StartProject;
