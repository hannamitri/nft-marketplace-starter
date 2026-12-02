import React from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import axios from 'axios';
import {useEffect, useState} from 'react';
import Slider from "react-slick";
import CountdownTimer from "../UI/CountdownTimer";
import Skeleton from "../UI/Skeleton";



const NewItems = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);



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



    
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2 data-aos="fade-up">New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
            

{loading ? (
  <Slider
    {...settings}
    arrows={false}
    infinite={false}
    className="hot-collections-slider"
  >
    {Array.from({ length: 4 }).map((_, index) => (
      <div className="collection-slide" key={index}>
        <div className="nft__item">

          {/* Author profile picture */}
          <div className="author_list_pp">
            <Skeleton
              width="50px"
              height="50px"
              borderRadius="50%"
            />
          </div>

          {/* Countdown timer */}
          <div className="skeleton-countdown">
            <Skeleton
              width="100px"
              height="30px"
              borderRadius="30px"
            />
          </div>

          {/* NFT image */}
          <div className="nft__item_wrap">
            <Skeleton
              width="100%"
              height="100%"
              borderRadius="6px"
            />
          </div>

          {/* NFT information */}
          <div className="nft__item_info">

            <h4>
              <Skeleton width="70%" height="18px" />
            </h4>

            <div className="nft__item_price">
              <Skeleton width="80px" height="14px" />
            </div>

            <div className="nft__item_like">
              <Skeleton width="35px" height="14px" />
            </div>

          </div>
        </div>
      </div>
    ))}
  </Slider>
) : (
<Slider {...settings} className="hot-collections-slider">
{items.map((item, index) => (
  <div className="collection-slide" key={index}>
    <div className="nft__item"
     data-aos="fade-up"
    data-aos-delay={(index % 4) * 200}>
      <div className="author_list_pp">
        <Link to={`/author/${item.authorId}`}>
          <img src={item.authorImage} alt="Author" />
          <i className="fa fa-check"></i>
        </Link>
      </div>

      <CountdownTimer expiryDate={item.expiryDate} />

      <div className="nft__item_wrap">
        <Link to={`/item-details/${item.nftId}`}>
          <img
            src={item.nftImage}
            className="nft__item_preview"
            alt={item.title}
          />
        </Link>
      </div>

      <div className="nft__item_info">
        <Link to="/item-details">
          <h4>{item.title}</h4>
        </Link>
        <div className="nft__item_price">
          {item.price} ETH
        </div>
        <div className="nft__item_like">
          <i className="fa fa-heart"></i>
          <span>{item.likes}</span>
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
