import React from "react";
import "../assets/css/contact.css";
import Video from '../assets/images/video.mp4';

const Contact: React.FC = () => {
  return (
    <section className="hero-video-section">

    
      <div className="video-container">
        <video autoPlay muted loop playsInline poster="fallback-image.jpg">
          <source src={Video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="overlay"></div>
      </div>


      <div className="hero-content">
        <h1>30%-70% On Selected Styles</h1>

        <div className="hero-buttons">
          <a href="#" className="btn">Shop Sale</a>
        
        </div>
      </div>

    </section>
  );
};

export default Contact;