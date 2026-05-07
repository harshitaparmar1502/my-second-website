import React from "react";
import "../assets/css/products.css";
import top from '../assets/images/top.avif';
import bottom from '../assets/images/bottom.avif';
import accessorie from '../assets/images/accessories.avif';


const Product: React.FC = () => {
  return (
    <section className="products">
    <div className="product-text-wrap">
      <div className="product-text">
          <h2>Shop by Category</h2>
           </div>
         <div className="span-text">
           <span className="text one"> Women</span>
           <span className="text two"> Men</span>

         </div>

     

    </div>

      <div className="product-container">

        <div className="product-card">
          <img src={top} alt="" />
          
          
          
          <button>Top</button>
        </div>

        <div className="product-card">
         
       <img src={bottom} alt="" />
          
          <button>Bottom</button>
        </div>

        <div className="product-card">
          <img src={accessorie} alt="" />
          
         
          <button>Accessories</button>
        </div>

       
      </div>
    </section>
  );
};

export default Product;