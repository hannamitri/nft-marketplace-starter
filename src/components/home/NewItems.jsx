import React from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import axios from 'axios';
import {useEffect, useState} from 'react';
import Slider from "react-slick";

// const NewItems = () => {
//   return (
//     <section id="section-items" className="no-bottom">
//       <div className="container">
//         <div className="row">
//           <div className="col-lg-12">
//             <div className="text-center">
//               <h2>New Items</h2>
//               <div className="small-border bg-color-2"></div>
//             </div>
//           </div>
//           {new Array(4).fill(0).map((_, index) => (
//             <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
//               <div className="nft__item">
//                 <div className="author_list_pp">
//                   <Link
//                     to="/author"
//                     data-bs-toggle="tooltip"
//                     data-bs-placement="top"
//                     title="Creator: Monica Lucas"
//                   >
//                     <img className="lazy" src={AuthorImage} alt="" />
//                     <i className="fa fa-check"></i>
//                   </Link>
//                 </div>
//                 <div className="de_countdown">5h 30m 32s</div>

//                 <div className="nft__item_wrap">
//                   <div className="nft__item_extra">
//                     <div className="nft__item_buttons">
//                       <button>Buy Now</button>
//                       <div className="nft__item_share">
//                         <h4>Share</h4>
//                         <a href="" target="_blank" rel="noreferrer">
//                           <i className="fa fa-facebook fa-lg"></i>
//                         </a>
//                         <a href="" target="_blank" rel="noreferrer">
//                           <i className="fa fa-twitter fa-lg"></i>
//                         </a>
//                         <a href="">
//                           <i className="fa fa-envelope fa-lg"></i>
//                         </a>
//                       </div>
//                     </div>
//                   </div>

//                   <Link to="/item-details">
//                     <img
//                       src={nftImage}
//                       className="lazy nft__item_preview"
//                       alt=""
//                     />
//                   </Link>
//                 </div>
//                 <div className="nft__item_info">
//                   <Link to="/item-details">
//                     <h4>Pinky Ocean</h4>
//                   </Link>
//                   <div className="nft__item_price">3.08 ETH</div>
//                   <div className="nft__item_like">
//                     <i className="fa fa-heart"></i>
//                     <span>69</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

const NewItems = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);

//   useEffect(() => {
//     axios
//       .get(`https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections`)
//       .then((res) => {
//           setCollections(res.data); // Correctly set the state with fetched data
//       })
//       .catch((error) => {
//           console.error("Error fetching data:", error); // Handle any errors
//       })
//           .finally(() => {
//       setLoading(false);
//   }, []); // Correct dependency array

useEffect(() => {
  axios
    .get("https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems")
    .then((res) => {
      setItems(res.data);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);

const NextArrow = ({ onClick }) => (
  <button
    type="button"
    className="collection-arrow collection-arrow-next"
    onClick={onClick}
    aria-label="Next collections"
  >
    ›
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    type="button"
    className="collection-arrow collection-arrow-prev"
    onClick={onClick}
    aria-label="Previous collections"
  >
    ‹
  </button>
);

    // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4, // Show 4 items
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />, // Use custom next arrow
    prevArrow: <PrevArrow />, // Use custom previous arrow
      responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
      },
    },
  ],
  };
console.log("New Items loading:", loading);
  return (

    //  <div className="nft__item">

                //  <div className="de_countdown">5h 30m 32s</div>

                //  <div className="nft__item_wrap">
                //    <div className="nft__item_extra">
                //      <div className="nft__item_buttons">
                //        <button>Buy Now</button>
                //        <div className="nft__item_share">
                //          <h4>Share</h4>
                //          <a href="" target="_blank" rel="noreferrer">
                //            <i className="fa fa-facebook fa-lg"></i>
                //          </a>
                //          <a href="" target="_blank" rel="noreferrer">
                //            <i className="fa fa-twitter fa-lg"></i>
                //          </a>
                //          <a href="">
                //            <i className="fa fa-envelope fa-lg"></i>
                //          </a>
                //        </div>
                //      </div>
                //      </div>
                //      </div>

    
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
            

{loading ? (
  <div>Loading skeletons here </div>
) : (
<Slider {...settings} className="hot-collections-slider">
  {items.map((collection, index) => (
    <div className="collection-slide" key={index}>
      <div className="nft_coll">
        <div className="nft_wrap">
          <Link to="/item-details">
            <img
              src={collection.nftImage}
              className="lazy img-fluid"
              alt={collection.title}
            />
          </Link>
        </div>

        <div className="nft_coll_pp">
          <Link to="/author">
            <img
              className="lazy pp-coll"
              src={collection.authorImage}
              alt={collection.title}
            />
          </Link>
          <i className="fa fa-check"></i>
        </div>

        <div className="nft_coll_info">
          <Link to="/explore">
            <h4>{collection.title}</h4>
          </Link>
          <span>{collection.price} ETH</span>
          <div className="nft__item_like">
            <i className="fa fa-heart"></i>
              <span>{collection.likes}</span>
          </div>
        </div>
      </div>
    </div>
  ))}
</Slider>
)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
