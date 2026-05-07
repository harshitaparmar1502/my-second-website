// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import "../assets/css/arrival.css";


// import img1 from "../assets/images/latest-arrival-1-1.webp";
// import img11 from "../assets/images/latest-arrival-1.webp";
// import img2 from "../assets/images/latest-arrival-2.webp";
// import img22 from "../assets/images/latest-arrival-2-2.webp";
// import img3 from "../assets/images/latest-arrival-3.webp";
// import img33 from "../assets/images/latest-arrival-3-3.webp";
// import img4 from "../assets/images/latest-arrival-4.webp";
// import img44 from "../assets/images/latest-arrival-4-4.webp";
// import img5 from "../assets/images/latest-arrival-5.webp";
// import img55 from "../assets/images/latest-arrival-55.avif";




// const products = [
//   {
//     img1: img11, img2: img1,
//     name: "Women's Oversized Sweatshirt",
//     oldPrice: "$85.00",
//     newPrice: "$51.00",
//     hasDiscount: true
//   },

//   {
//     img1: img2, img2: img22,

//     name: " Drawstring Linen Pants",
//     oldPrice: "$45.00",

//   },
//   {
//     img1: img3, img2: img33,
//     name: " Bucket Hat",
//     oldPrice: "$30.00",
//     newPrice: "$9.00",
//     hasDiscount: true

//   },
//   {
//     img1: img4, img2: img44,
//     name: " Unisex Oversized T-Shirt",
//     oldPrice: "$40.00",
//     newPrice: "$29.00",
//     hasDiscount: true

//   },
//   {
//     img1: img5, img2: img55,
//     name: " Women's Crewneck Sweater",
//     oldPrice: "$120.00",

//   },
//   {
//     img1: img11, img2: img1,
//     name: "Women's Oversized Sweatshirt",
//     oldPrice: "$80.00",
//     newPrice: "$51.00",
//     hasDiscount: true
//   },

//   {
//     img1: img3, img2: img33,
//     name: " Bucket Hat",
//     oldPrice: "$29.00",
//     newPrice: "$9.00",
//     hasDiscount: true
//   },

// ];


// const Arrival: React.FC = () => {



//   const PrevArrow = ({ onClick, currentSlide }: any) => (
//     currentSlide !== 0 && (
//       <div className="custom-arrow prev-arrow" onClick={onClick}>
//         <i className="fa-solid fa-angle-left"></i>
//       </div>
//     )
//   );

//  const NextArrow = ({ onClick, currentSlide, slideCount }: any) => (
//   currentSlide < slideCount - 1 && (
//     <div className="custom-arrow next-arrow" onClick={onClick}>
//       <i className="fa-solid fa-angle-right"></i>
//     </div>
//   )
// );

//   const settings = {
//   dots: false,
//   infinite: false,
//   speed: 500,
//   slidesToShow: 4,
//   slidesToScroll: 1,
//   nextArrow: <NextArrow />,
//   prevArrow: <PrevArrow />,

//   responsive: [
//     {
//       breakpoint: 1024, 
//       settings: {
//         slidesToShow: 3,
//         slidesToScroll: 1,
//         // infinite: true,
//       }
//     },
//     {
//       breakpoint: 768, 
//       settings: {
//         slidesToShow: 2,
//         slidesToScroll: 1,
//       }
//     },
//     {
//       breakpoint: 480, 
//       settings: {
//         slidesToShow: 1,
//         slidesToScroll: 1,
//       }
//     }
//   ]
// };
//   return (
//     <section className="arrival" id="arrival">
//       <h3>Latest Arrival</h3>

//      <Slider key={window.innerWidth} {...settings}>
//         {products.map((item, index) => (
//           <div key={index} className="card-wrapper">
//             <div className="card">
//               <div className="img-box">
//                 <img src={item.img1} alt="product" className="default-img" />
//                 <img src={item.img2} alt="hover" className="hover-img" />

//               </div>

//               <div className="product-detail">
//                 <p>{item.name}</p>

//                 {item.oldPrice && (
//                   <span className="price old">{item.oldPrice}</span>
//                 )}

//                 <span className="price new">{item.newPrice}</span>
//               </div>

//               {item.hasDiscount && (
//                 <span className="off">40% OFF</span>
//               )}
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// };

// export default Arrival;
// 
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "../assets/css/arrival.css";

import img1 from "../assets/images/latest-arrival-1-1.webp";
import img11 from "../assets/images/latest-arrival-1.webp";
import img2 from "../assets/images/latest-arrival-2.webp";
import img22 from "../assets/images/latest-arrival-2-2.webp";
import img3 from "../assets/images/latest-arrival-3.webp";
import img33 from "../assets/images/latest-arrival-3-3.webp";
import img4 from "../assets/images/latest-arrival-4.webp";
import img44 from "../assets/images/latest-arrival-4-4.webp";
import img5 from "../assets/images/latest-arrival-5.webp";
import img55 from "../assets/images/latest-arrival-55.avif";

interface Product {
  img1: string;
  img2: string;
  name: string;
  oldPrice: string;
  newPrice?: string;
  hasDiscount?: boolean;
}

const products: Product[] = [
  {
    img1: img11,
    img2: img1,
    name: "Women's Oversized Sweatshirt",
    oldPrice: "$85.00",
    newPrice: "$51.00",
    hasDiscount: true,
  },

  {
    img1: img2,
    img2: img22,
    name: "Drawstring Linen Pants",
    oldPrice: "$45.00",
  },

  {
    img1: img3,
    img2: img33,
    name: "Bucket Hat",
    oldPrice: "$30.00",
    newPrice: "$9.00",
    hasDiscount: true,
  },

  {
    img1: img4,
    img2: img44,
    name: "Unisex Oversized T-Shirt",
    oldPrice: "$40.00",
    newPrice: "$29.00",
    hasDiscount: true,
  },

  {
    img1: img5,
    img2: img55,
    name: "Women's Crewneck Sweater",
    oldPrice: "$120.00",
  },

  {
    img1: img11,
    img2: img1,
    name: "Women's Oversized Sweatshirt",
    oldPrice: "$80.00",
    newPrice: "$51.00",
    hasDiscount: true,
  },

  {
    img1: img3,
    img2: img33,
    name: "Bucket Hat",
    oldPrice: "$29.00",
    newPrice: "$9.00",
    hasDiscount: true,
  },
];

const PrevArrow = ({ onClick, currentSlide }: any) => {
  return currentSlide !== 0 ? (
    <div className="custom-arrow prev-arrow" onClick={onClick}>
      <i className="fa-solid fa-angle-left"></i>
    </div>
  ) : null;
};

const NextArrow = ({
  onClick,
  currentSlide,
  slideCount,
  slidesToShow,
}: any) => {
  return currentSlide < slideCount - slidesToShow ? (
    <div className="custom-arrow next-arrow" onClick={onClick}>
      <i className="fa-solid fa-angle-right"></i>
    </div>
  ) : null;
};

const Arrival: React.FC = () => {
  const [slides, setSlides] = useState(4);

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth <= 576) {
        setSlides(1);
      } else if (window.innerWidth <= 991) {
        setSlides(2);
      } else if (window.innerWidth <= 1200) {
        setSlides(3);
      } else {
        setSlides(4);
      }
    };

    updateSlides();

    window.addEventListener("resize", updateSlides);

    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: slides,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow slidesToShow={slides} />,
  };

  return (
    <section className="arrival" id="arrival">
      <h3>Latest Arrival</h3>

      <Slider key={slides} {...settings}>
        {products.map((item, index) => (
          <div key={index} className="card-wrapper">
            <div className="card">
              <div className="img-box">
                <img
                  src={item.img1}
                  alt={item.name}
                  className="default-img"
                />

                <img
                  src={item.img2}
                  alt={item.name}
                  className="hover-img"
                />

                {item.hasDiscount && (
                  <span className="off">40% OFF</span>
                )}
              </div>

              <div className="product-detail">
                <p>{item.name}</p>

                <div className="prices">
                  <span
                    className={`price ${
                      item.newPrice ? "old" : ""
                    }`}
                  >
                    {item.oldPrice}
                  </span>

                  {item.newPrice && (
                    <span className="price new">
                      {item.newPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Arrival;