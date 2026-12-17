import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ExploreItems = ({ items = [], loading = false }) => {
  const [visibleCount, setVisibleCount] = useState(8);
  const [now, setNow] = useState(Date.now());
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (expiryDate) => {
    const expiryTime = Number(expiryDate);
    if (
      expiryDate == null ||
      expiryDate === "" ||
      !Number.isFinite(expiryTime)
    ) {
      return "No expiry";
    }

    const totalSeconds = Math.max(
      0,
      Math.floor((expiryTime - now) / 1000)
    );
    if (totalSeconds === 0) return "Ended";

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (number) => String(number).padStart(2, "0");

    return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const sortedItems =
    sortOrder === ""
      ? items
      : [...items].sort((first, second) => {
          const field = sortOrder.startsWith("price") ? "price" : "likes";
          const firstValue = Number(first[field]);
          const secondValue = Number(second[field]);

          if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
            if (Number.isFinite(firstValue)) return -1;
            if (Number.isFinite(secondValue)) return 1;
            return 0;
          }

          return sortOrder.endsWith("low_to_high")
            ? firstValue - secondValue
            : secondValue - firstValue;
        });

  if (loading) {
    return (
      <>
        <div className="col-12 mb-3" aria-hidden="true">
          <Skeleton width={220} height={40} />
        </div>
        {Array.from({ length: 8 }, (_, index) => (
          <div
            className="explore-card col-12 col-sm-6 col-lg-3"
            key={`explore-skeleton-${index}`}
            aria-hidden="true"
          >
            <div className="nft__item">
              <div className="author_list_pp">
                <Skeleton circle width={50} height={50} />
              </div>
              <div className="de_countdown">
                <Skeleton width={90} height={16} />
              </div>
              <div className="nft__item_wrap explore-card__media">
                <Skeleton height="100%" />
              </div>
              <div className="nft__item_info">
                <Skeleton width="70%" height={20} />
                <Skeleton width="35%" height={16} />
                <Skeleton width="25%" height={16} />
              </div>
            </div>
          </div>
        ))}
        <div className="visually-hidden" role="status">
          Loading explore items...
        </div>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <div className="col-12 text-center">
        <p>No explore items are available.</p>
      </div>
    );
  }

  return (
    <>
      <div className="col-12 mb-3">
        <select
          id="filter-items"
          aria-label="Sort explore items"
          value={sortOrder}
          onChange={(event) => {
            setSortOrder(event.target.value);
            setVisibleCount(8);
          }}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {sortedItems.slice(0, visibleCount).map((item) => (
        <div
          key={item.id}
          className="explore-card col-12 col-sm-6 col-lg-3"
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to={`/author/${item.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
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
              {formatCountdown(item.expiryDate)}
            </div>

            <div className="nft__item_wrap explore-card__media">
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
      {visibleCount < sortedItems.length && (
        <div className="col-md-12 text-center">
          <button
            type="button"
            id="loadmore"
            className="btn-main lead"
            onClick={() =>
              setVisibleCount((currentCount) => currentCount + 4)
            }
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
