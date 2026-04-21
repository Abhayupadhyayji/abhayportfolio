import React, { useState } from "react";
import "./Contact.css";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";

const Contact = () => {

  const [popup, setPopup] = useState({
    show: false,
    message: "",
  });

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "d503daf8-8e5f-4aec-b922-6417b3547f61");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json(); // ✅ FIXED

    if (data.success) {
      setPopup({
        show: true,
        message: "✅ Message sent successfully!",
      });

      event.target.reset();

      setTimeout(() => {
        setPopup({ show: false, message: "" });
      }, 3000);

    } else {
      setPopup({
        show: true,
        message: "❌ Something went wrong!",
      });

      setTimeout(() => {
        setPopup({ show: false, message: "" });
      }, 3000);
    }
  };

  return (
    <div id="contact" className="contact">

      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>

      <div className="contact-section">

    
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I am open to new opportunities and collaborations. Feel free to reach out if you have a project or idea to discuss.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" />
              <p>abhayupadhyay766@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" />
              <p>+919696499627</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <p>Lucknow, Uttar Pradesh</p>
            </div>
          </div>
        </div>

      
        <form onSubmit={onSubmit} className="contact-right">
          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" required />

          <label>Your E-mail</label>
          <input type="email" placeholder="Enter your email" name="email" required />

          <label>Tell me about your project here..</label>
          <textarea
            name="message"
            placeholder="Type your message here..."
            rows="8"
            required
          ></textarea>

          <button type="submit" className="contact-submit">
            Submit now
          </button>
        </form>
      </div>

      {popup.show && (
        <div className="popup">
          <div className="popup-box">
            <p>{popup.message}</p>
            <button onClick={() => setPopup({ show: false, message: "" })}>
              OK
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Contact;