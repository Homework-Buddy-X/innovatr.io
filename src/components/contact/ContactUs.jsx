import "../../assets/css/contact/contactus.css";
import image from "../../assets/images/hermes 1.webp";

function ContactUs() {
  return (
    <>
      <section className="contact-main">
        <div className="contact-text-left">
          <span className="colored bai"> Contact Us</span>
          <h2 className="bai">
            Tokenize Your Creative <br /> Work with Innovatr
          </h2>
          <span className="contact-span">
            Are you a musician, artist, real estate developer, or IP holder{" "}
            <br />
            looking to tokenize your creations and raise funds directly <br />{" "}
            from your community? Innovatr is here to help you transform <br />{" "}
            your work into a digital asset and open it up to investors <br />{" "}
            from around the world.
            <br className="keep" />
            <br className="keep" />
            Use the form below to reach out to our team and start the <br />
            journey of tokenizing your music, art, properties, or <br />{" "}
            intellectual property. We’ll guide you through the process <br />{" "}
            and provide you with everything you need to get started. future.
          </span>
          <div className="buttons">
            <button disabled className="filled gray-out">
              <span> Launch the App</span>
            </button>
            <button
              onClick={() =>
                window.open("https://innovatr.gitbook.io/whitepaper", "_blank")
              }
              className="gradient-border-button"
            >
              <span>Whitepaper</span>
            </button>
          </div>
          <span className="contact-span-mobile">
            Are you a musician, artist, real estate developer, or IP holder{" "}
            <br />
            looking to tokenize your creations and raise funds directly <br />{" "}
            from your community? Innovatr is here to help you transform <br />{" "}
            your work into a digital asset and open it up to investors <br />{" "}
            from around the world.
          </span>

          <span className="contact-span-mobile contact-span-mobile-second">
            Use the form below to reach out to our team and start the <br />
            journey of tokenizing your music, art, properties, or <br />{" "}
            intellectual property. We’ll guide you through the process <br />{" "}
            and provide you with everything you need to get started. future.
          </span>
        </div>
        <div className="contact-image-holder">
          <div className="images">
            <img className="imageOne" src={image} alt="" />
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactUs;
