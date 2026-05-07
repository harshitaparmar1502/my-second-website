import React from "react";
import "../assets/css/home.css";



const Home: React.FC = () => {

    return (
        <section className="home" id="home">
            <div className="home-wrap">
                <div className="home-content">
                    <h1>Start with the basics</h1>
                    <div className="btn-group">
                        <button>Shop Women</button>
                        <button>Shop Men</button>
                    </div>
                </div>
            </div>
           <div className="moving-wrapper">
  <div className="moving-text">

    
    <div className="moving-text-content">
      <h3>• Up to 70% off</h3>
      <h3>• Shop Sale</h3>
      <h3>• Up to 70% off</h3>
      <h3>• Shop Sale</h3>
    </div>

    
    <div className="moving-text-content">
      <h3>• Up to 70% off</h3>
      <h3>• Shop Sale</h3>
      <h3>• Up to 70% off</h3>
      <h3>• Shop Sale</h3>
    </div>

  </div>
</div>

        </section>


    );
}; export default Home;