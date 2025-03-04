import "../../assets/css/tokenization/getstarted.css";
import image from "../../assets/images/Subtract.png";
import bg from "../../assets/images/SubtractBG.svg";
import image1 from "../../assets/images/Subtract(2).png";
import { useNavigate } from "react-router-dom";

function GetStarted() {
  const navigate = useNavigate()
  return (
    <>
      <section className="tokenization-get-started">
        <h2 className="bai">Get Started with Tokenization</h2>

        <p className="colored bai">Ready to Own a Piece of Creativity?</p>
        <div className="get-started-cards-container">
          <div className="get-started-card">
            <img className="bg" src={bg} alt="" />
            <img className="get-started-card-img" src={image} alt="" />
            <div className="get-started-card-text">
              <h2 className="bai">Creators</h2>

              <span>
                Tokenize your work and directly engage with your community.
              </span>
              <button onClick={()=> navigate('/contact')} className="filled"> Launch the app</button>
            </div>
          </div>
          <div className="get-started-card">
            <img className="bg" src={bg} alt="" />

            <img className="get-started-card-img" src={image1} alt="" />
            <div className="get-started-card-text">
              <h2 className="bai">Fans / Investors</h2>
              <span>
                Invest, and own a part of the projects you believe in.
              </span>
              <button onClick={()=> navigate('/contact')} className="filled"> Launch the app</button>
            </div>
          </div>
        </div>
        <button onClick={()=> navigate('/contact')} className="filled mobile-btn-token">Launch the App</button>
      </section>
    </>
  );
}

export default GetStarted;
