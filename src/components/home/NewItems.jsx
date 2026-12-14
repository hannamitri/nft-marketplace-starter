import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import Slider from "react-slick";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function NewItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(Date.now());
  const skeletonCount = 4;
  const slideCount = loading ? skeletonCount : items.length;
  const slidesToShow = Math.max(1, Math.min(4, slideCount));
  const sliderSettings = {
    dots: !loading,
    arrows: !loading,
    infinite: !loading && items.length > slidesToShow,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: Math.min(3, slideCount) },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: Math.min(2, slideCount) },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: Math.min(1, slideCount) },
      },
    ],
  };

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    const fetchNewItems = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems"
        );
        if (!Array.isArray(response.data)) {
          throw new Error("New items response must be an array.");
        }
        setItems(response.data);
      } catch (fetchError) {
        setError("Unable to load new items.");
      } finally {
        setLoading(false);
      }
    };

    fetchNewItems();
  }, []);

  function formatCountdown(expiryDate, now) {
    const expiryTime = Number(expiryDate);
    if (expiryDate == null || expiryDate === "" || !Number.isFinite(expiryTime)) {
      return "No expiry";
    }

    const totalSeconds = Math.max(0, Math.floor((expiryTime - now) / 1000));
    if (totalSeconds === 0) return "Ended";

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (number) => String(number).padStart(2, "0");

    return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

return (
<section id="section-items" className="no-bottom" aria-busy={loading}>
<div className="container">
<div className="row">
  <div className="col-lg-12">
    <div className="text-center">
      <h2>New Items</h2>
      <div className="small-border bg-color-2"></div>
    </div>
  </div>
      {loading && (
        <>
      <div className="visually-hidden" role="status">
        Loading new items...
      </div>
      <div className="col-12" aria-hidden="true">
<Slider {...sliderSettings}>
  {Array.from({ length: skeletonCount }, (_, index) => (
<div key={`skeleton-${index}`} className="px-2">
<div className="nft__item">
<div className="author_list_pp">
  <Skeleton circle width={50} height={50} />
        </div>
        <div className="de_countdown">
          <Skeleton width={90} height={16} />
      </div>
      <div className="nft__item_wrap">
        <Skeleton height={220} />
      </div>
      <div className="nft__item_info">
        <Skeleton width="70%" height={20} />
        <Skeleton width="35%" height={16} />
        <Skeleton width="25%" height={16} />
      </div>
    </div>
    </div>
  ))}
</Slider>
  </div>
</>
  )}
  {error && (
    <div className="col-12 text-center" role="alert">
      <p>{error}</p>
    </div>
  )}
  {!loading && !error && items.length === 0 && (
    <div className="col-12 text-center">
      <p>No new items are available.</p>
    </div>
  )}
  {!loading && !error && items.length > 0 && (
    <div className="col-12">
      <Slider {...sliderSettings}>
        {items.map((item) => (
          <div key={item.id} className="px-2">
            <div className="nft__item">
              <div className="author_list_pp">
                <Link
      to={`/author/${item.authorId}`}
      title={`Creator: ${item.title}`}
    >
      <img
        className="lazy"
        src={item.authorImage || AuthorImage}
        alt={`${item.title} creator`}
      />
      <i className="fa fa-check"></i>
    </Link>
  </div>
  <div className="de_countdown">
  {formatCountdown(item.expiryDate, now)}
</div>
    <div className="nft__item_wrap">
      <div className="nft__item_extra">
  <div className="nft__item_buttons">
    <button>Buy Now</button>
    <div className="nft__item_share">
      <h4>Share</h4>
      <a href="" target="_blank" rel="noreferrer">
        <i className="fa fa-facebook fa-lg"></i>
      </a>
      <a href="" target="_blank" rel="noreferrer">
        <i className="fa fa-twitter fa-lg"></i>
      </a>
      <a href="">
        <i className="fa fa-envelope fa-lg"></i>
      </a>
    </div>
        </div>
      </div>
      <Link to={`/item-details/${item.nftId}`}>
        <img
          src={item.nftImage || nftImage}
          className="lazy nft__item_preview"
          alt={item.title}
        />
      </Link>
    </div>
    <div className="nft__item_info">
      <Link to={`/item-details/${item.nftId}`}>
        <h4>{item.title}</h4>
      </Link>
      <div className="nft__item_price">{item.price} ETH</div>
      <div className="nft__item_like">
        <i className="fa fa-heart"></i>
        <span>{item.likes}</span>
        </div>
      </div>
    </div>
  </div>
    ))}
  </Slider>
      </div>
    )}
    </div>
  </div>
</section>
);
}

export default NewItems;
