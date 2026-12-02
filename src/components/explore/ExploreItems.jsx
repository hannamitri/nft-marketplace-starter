import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";
import axios from "axios";
import CountdownTimer from "../UI/CountdownTimer";

const ExploreItems = () => {
  const [loading, setLoading] = useState(true);
  const [explore, setExplore] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    setLoading(true);
    setVisibleCount(8);

    axios
      .get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore",
        {
          params: filter ? { filter: filter } : {},
        }
      )
      .then((res) => {
        setExplore(res.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [filter]);

  return (
    <>
      {/* Sorting dropdown */}
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">
            Price, Low to High
          </option>
          <option value="price_high_to_low">
            Price, High to Low
          </option>
          <option value="likes_high_to_low">
            Most liked
          </option>
        </select>
      </div>

      {loading ? (
        Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{
              display: "block",
              backgroundSize: "cover",
            }}
          >
            <div className="nft__item">

              {/* Author skeleton */}
              <div className="author_list_pp">
                <Skeleton
                  width="50px"
                  height="50px"
                  borderRadius="50%"
                />
              </div>

              {/* Countdown skeleton */}
              <div className="skeleton-countdown">
                <Skeleton
                  width="100px"
                  height="30px"
                  borderRadius="30px"
                />
              </div>

              {/* NFT image skeleton */}
              <div className="nft__item_wrap explore-skeleton-image">
                <Skeleton
                  width="100%"
                  height="100%"
                  borderRadius="6px"
                />
              </div>

              {/* NFT information skeleton */}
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
        ))
      ) : (
        explore.slice(0, visibleCount).map((item, index) => (
          <div
            key={index}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{
              display: "block",
              backgroundSize: "cover",
            }}
          >
            <div className="nft__item">

              {/* Author image */}
              <div className="author_list_pp">
                <Link
                  to={`/author/${item.authorId}`}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                >
                  <img
                    className="lazy"
                    src={item.authorImage}
                    alt="Author"
                  />
                  <i className="fa fa-check"></i>
                </Link>
              </div>

              {/* Countdown timer */}
              <CountdownTimer expiryDate={item.expiryDate} />

              {/* NFT image */}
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
                    src={item.nftImage}
                    className="lazy nft__item_preview"
                    alt={item.title}
                  />
                </Link>
              </div>

              {/* NFT information */}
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
        ))
      )}

      {/* Load More button */}
      {!loading && visibleCount < explore.length && (
        <div className="col-md-12 text-center">
          <button
            type="button"
            id="loadmore"
            className="btn-main lead"
            onClick={() => setVisibleCount((prev) => prev + 4)}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;