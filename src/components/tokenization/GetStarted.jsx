import "../../assets/css/tokenization/getstarted.css";
import image from "../../assets/images/Subtract.webp";
import bg from "../../assets/images/SubtractBG.svg";
import image1 from "../../assets/images/Subtract(2).webp";

function GetStarted() {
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
              <button
                disabled
                className="filled gray-out"
                style={{
                  width: "95%",
                }}
              >
                {" "}
                Launch the app
              </button>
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
              <button
                disabled
                className="filled gray-out"
                style={{
                  width: "95%",
                }}
              >
                Launch the app
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default GetStarted;
