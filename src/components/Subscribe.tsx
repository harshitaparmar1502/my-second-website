import React, { useState } from "react";
import '../assets/css/subscribe.css';

const Subscribe: React.FC = () => {

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!consent) {
      alert("Please accept the checkbox");
      return;
    }

    console.log("Email:", email);
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        
        <h2 className="headline">Subscribe and save 10%</h2>
        <p className="sub-headline">on your first order</p>

        <form className="subscribe-form" onSubmit={handleSubmit}>
          
          <div className="input-group">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Enter your email*</label>
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <label>Yes, subscribe me to your newsletter.</label>
          </div>

          <button type="submit" className="subscribe-btn">
            Subscribe
          </button>

        </form>

      </div>
    </section>
  );
};

export default Subscribe;