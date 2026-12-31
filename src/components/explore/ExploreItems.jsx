import React, { useEffect, useState } from "react";
import axios from "axios";
import AOS from "aos";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [visibleItems, setVisibleItems] = useState(8);
  const [now, setNow] = useState(Date.now());

useEffect(() => {
  async function fetchItems() {
    setLoading(true);
    try {
      const { data } = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore",
        { params: filter ? { filter } : {} }
      );
      setItems(data);
    } catch (error) {
      console.error("Error fetching explore items:", error);
    } finally {
      setLoading(false);
    }
  }

   fetchItems();
   }, [filter]);
   useEffect(() => {
  const interval = setInterval(() => {
    setNow(Date.now());
  }, 1000);

  return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loading) return;

    let secondFrame;

    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        AOS.refreshHard();
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [loading, visibleItems, items]);

  function getCountdown(expiryDate) {
  if (!expiryDate || expiryDate <= now) return null;

  const remaining = Math.floor((expiryDate - now) / 1000);
  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return `${hours}h ${minutes}m ${seconds}s`;
  }

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(event) => {
          setFilter(event.target.value);
          setVisibleItems(8);
         }}
      >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {loading
  ? new Array(8).fill(0).map((_, index) => (
            <div
        key={`skeleton-${index}`}
        className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
        style={{ display: "block", backgroundSize: "cover" }}
      >
        <div className="nft__item">
          <div className="author_list_pp">
            <Skeleton width="50px" height="50px" borderRadius="50%" />
          </div>
          <div className="nft__item_wrap">
            <Skeleton width="100%" height="250px" />
          </div>
          <div className="nft__item_info">
            <Skeleton width="70%" height="20px" />
            <Skeleton width="40%" height="16px" />
          </div>
        </div>
      </div>
    ))
  : items.slice(0, visibleItems).map((item) => (
        <div
          key={`nft-${item.id}`}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item" data-aos="fade-up" data-aos-offset="0" data-aos-duration="1500">
            <div className="author_list_pp">
              <Link
                to={`/author/${item.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src={item.authorImage} alt="Author" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
            {getCountdown(item.expiryDate) && (
              <div className="de_countdown">
               {getCountdown(item.expiryDate)}
             </div>
            )}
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
                <img src={item.nftImage} className="lazy nft__item_preview" alt={item.title} />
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
      {!loading && visibleItems < items.length && (
       <div className="col-md-12 text-center">
        <button
         id="loadmore"
        className="btn-main lead"
        onClick={() => setVisibleItems((prev) => prev + 8)}
      >
      Load more
    </button>
  </div>
)}
    </>
  );
};

export default ExploreItems;
