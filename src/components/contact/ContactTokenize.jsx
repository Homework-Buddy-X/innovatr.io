"use client";

import "../../assets/css/contact/contacttokenize.css";
import image from "../../assets/images/contact-form.svg";
import topBotAnimation from "../../assets/lotties/middle.json";
import Lottie from "lottie-react";
export default function TokenizationForm() {
  return (
    <div className="form-container bai" style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          pointerEvents: "none",
          zIndex: 1,
          width: "2250px",
          top: 0,
        }}
        className="lottie-contact-form"
      >
        <Lottie animationData={topBotAnimation} loop={true} />
      </div>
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
      <img className="form-background" src={image} alt="" />
      <div className="form-wrapper">
        <div className="form-content">
          <div className="form-header">
            <h2 className="form-title bai">
              Tokenize Your Creative <br /> Work with Innovatr
            </h2>
            <p className="form-subtitle bai">Lets get you funded</p>
          </div>

          <form className="form-grid">
            <div className="form-field-left">
              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <input id="fullName" type="text" className="form-input bai" />
              </div>

              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input id="email" type="email" className="form-input bai" />
              </div>

              <div className="form-field description-field">
                <label htmlFor="description" className="form-label">
                  Why would you like funding?
                </label>
                <textarea id="description" className="form-textarea" />
              </div>
            </div>

            <div className="form-field-right">
              <div className="form-field-group">
                <div className="form-field">
                  <label htmlFor="instagram" className="form-label">
                    Instagram
                  </label>
                  <div className="input-box">
                    <span className="input-box-icon bai">@</span>
                    <input
                      id="instagram"
                      type="text"
                      className="form-input bai"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="youtube" className="form-label">
                    YouTube
                  </label>
                  <div className="input-box">
                    <span className="input-box-icon bai">@</span>
                    <input
                      id="youtube"
                      type="text"
                      className="form-input bai"
                    />
                  </div>
                </div>
              </div>

              <div className="form-field-group">
                <div className="form-field">
                  <label htmlFor="twitter" className="form-label">
                    X
                  </label>
                  <div className="input-box">
                    <span className="input-box-icon bai">@</span>
                    <input
                      id="twitter"
                      type="text"
                      className="form-input bai"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="spotify" className="form-label">
                    Spotify
                  </label>
                  <div className="input-box">
                    <span className="input-box-icon bai">@</span>
                    <input
                      id="spotify"
                      type="text"
                      className="form-input bai"
                    />
                  </div>
                </div>
              </div>

              <div className="form-field description-field">
                <label htmlFor="description" className="form-label">
                  Brief Description of Your Project
                </label>
                <textarea id="description" className="form-textarea" />
              </div>
            </div>
            <div className="form-field form-submit">
              <span>
                Once you submit your inquiry, one of our specialists will get in
                touch with you to discuss the next steps for tokenizing your
                work.
              </span>

              <button type="submit" className="submit-button filled">
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
