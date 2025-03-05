import "../assets/css/divein.css";
import image from "../assets/images/DOWNLOAD APP 1.webp";

function DiveIn() {
  return (
    <>
      <section className="dive-in">
        <div className="dive-in-shape">
          <div className="shape">
            <div className="shape-text">
              <h2 className="bai">Ready to Dive In?</h2>
              <span>
                Join Innovatr and start investing in the future of music, art,{" "}
                <br />
                real estate, and IP today.
              </span>
              <button disabled className="filled gray-out">Launch the App</button>
            </div>
          </div>
        </div>
        <img src={image} alt="" />
      </section>
    </>
  );
}

export default DiveIn;
