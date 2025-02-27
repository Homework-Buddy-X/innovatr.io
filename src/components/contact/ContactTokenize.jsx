"use client";

import "../../assets/css/contact/contacttokenize.css";
import image from "../../assets/images/contact-form.svg";

export default function TokenizationForm() {


  return (
    <div className="form-container">
      <img className="form-background" src={image} alt="" />
      <div className="form-wrapper">
        <div className="form-content">
          <div className="form-header">
            <h2 className="form-title bai">
              Tokenize Your Creative <br /> Work with Innovatr
            </h2>
            <p className="form-subtitle bai">Tokenization Inquiry Form</p>
          </div>

          <form  className="form-grid">
            <div className="form-field-left">
              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="form-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                />
              </div>

              <div className="form-field full-width">
                <label className="form-label">Type of Asset to Tokenize</label>
                <div className="asset-types">
                  <div className="asset-types-cont">
                    <button type="button" className="asset-type-badge colored">
                      <span>
                      Music

                      </span>
                    </button>
                    <button type="button" className="asset-type-badge">
                      Art
                    </button>
                  </div>

                  <div className="asset-types-cont">
                    <button type="button" className="asset-type-badge">
                      Real Estate
                    </button>
                    <button type="button" className="asset-type-badge">
                      IP
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-field-right">
              <div className="form-field">
                <label htmlFor="projectName" className="form-label">
                  Project Name / Title
                </label>
                <input
                  id="projectName"
                  type="text"
                  className="form-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="startDate" className="form-label">
                  Desired Tokenization Start Date
                </label>
                <input
                  id="startDate"
                  type="date"
                  className="form-input"
                />
              </div>

              <div className="form-field description-field">
                <label htmlFor="description" className="form-label">
                  Brief Description of Your Project
                </label>
                <textarea id="description" className="form-textarea" />
              </div>
            </div>
            <div className="form-field form-submit">
    <span>Once you submit your inquiry, one of our specialists will get in touch with you to discuss the next steps for tokenizing your work.</span>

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