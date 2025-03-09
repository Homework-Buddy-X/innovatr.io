import "../assets/css/style.css";
import "../assets/css/responsive.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DiveIn from "../components/DiveIn";
import ContactUs from "../components/contact/ContactUs";
import ContactTokenize from "../components/contact/ContactTokenize";
import SideElement from "../components/SideElement";
import NavbarArrow from "../components/navbar-arrow";

function Contact() {
  window.scrollTo(0, 0);
  return (
    <>
      <div className="wrapper contact-wrapper">
        <div className="main-wrapper">
          <SideElement swap={true} empty={true} />
          <div className="container">
            <Navbar />

            <ContactUs />
          </div>
          <SideElement swap={false} empty={true} />
        </div>
        <div style={{ position: "relative" }}>
          <div
            className="gradient-circle"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              transform: "translateX(50%)",
              width: "1500px",
              height: "1500px",
            }}
          />
          <ContactTokenize />
        </div>
        <div className="container">
          <DiveIn />
        </div>

        <Footer />
        <NavbarArrow />
      </div>
    </>
  );
}

export default Contact;
