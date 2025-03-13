"use client";

import "../../assets/css/contact/contacttokenize.css";
import image from "../../assets/images/contact-form.svg";
import topBotAnimation from "../../assets/lotties/middle.json";
import Lottie from "lottie-react";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

export default function TokenizationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    fundingReason: "",
    instagram: "",
    youtube: "",
    twitter: "",
    spotify: "",
    projectDescription: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = {
        service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
        template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        user_id: import.meta.env.VITE_EMAILJS_USER_ID,
        template_params: {
          fullName: formData.fullName,
          email: formData.email,
          fundingReason: formData.fundingReason,
          instagram: formData.instagram,
          youtube: formData.youtube,
          twitter: formData.twitter,
          spotify: formData.spotify,
          projectDescription: formData.projectDescription,
        },
      };

      await axios.post("https://api.emailjs.com/api/v1.0/email/send", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      toast.success(
        "Thank you! Your inquiry has been sent successfully. Our specialists will contact you soon.",
        {
          duration: 5000,
          style: {
            background: "#363636",
            color: "#fff",
          },
        },
      );

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        fundingReason: "",
        instagram: "",
        youtube: "",
        twitter: "",
        spotify: "",
        projectDescription: "",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error(
        "Unable to send your inquiry. Please try again or contact support if the issue persists.",
        {
          duration: 5000,
          style: {
            background: "#411212",
            color: "#fff",
          },
        },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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

          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="form-field-left">
              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="form-input bai"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input bai"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-field description-field">
                <label htmlFor="fundingReason" className="form-label">
                  Why would you like funding?
                </label>
                <textarea
                  id="fundingReason"
                  className="form-textarea"
                  value={formData.fundingReason}
                  onChange={handleInputChange}
                  required
                />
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
                      value={formData.instagram}
                      onChange={handleInputChange}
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
                      value={formData.youtube}
                      onChange={handleInputChange}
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
                      value={formData.twitter}
                      onChange={handleInputChange}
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
                      value={formData.spotify}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              <div className="form-field description-field">
                <label htmlFor="projectDescription" className="form-label">
                  Brief Description of Your Project
                </label>
                <textarea
                  id="projectDescription"
                  className="form-textarea"
                  value={formData.projectDescription}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="form-field form-submit">
              <span>
                Once you submit your inquiry, one of our specialists will get in
                touch with you to discuss the next steps for tokenizing your
                work.
              </span>

              <button
                type="submit"
                className="submit-button filled"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="spinner"></div>
                ) : (
                  "Submit Inquiry"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
