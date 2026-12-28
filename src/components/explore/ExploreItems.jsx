import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Countdown from "../UI/ExpirationCountdown";
import Skeleton from "../UI/Skeleton";

const INITIAL_VISIBLE_COUNT = 8;

const ExploreItems = () => {

  const [explore, setExplore] = useState([]);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const { data } = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore",
          { params: filter ? { filter } : {} }
        );
        if (active) setExplore(data);
      } catch (error) {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchData();
    return () => { active = false; };
  }, [filter]);

  function handleFilterChange(event) {
    setLoading(true);
    setError(false);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setFilter(event.target.value);
  }
  
  return (
    <>
      <div>
        <select id="filter-items" aria-label="Filter explore items" value={filter} onChange={handleFilterChange}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {loading && <div role="status" className="visually-hidden">Loading explore items...</div>}
      {error && <p role="alert">Unable to load explore items. Please try again later.</p>}
      {loading ? Array.from({ length: INITIAL_VISIBLE_COUNT }, (_, index) => (
        <div key={index} className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12" style={{ display: "block" }} aria-hidden="true">
          <div className="nft__item">
            <div className="author_list_pp">
              <Skeleton width="50px" height="50px" borderRadius="50%" />
            </div>
            <div className="nft__item_wrap">
              <Skeleton width="100%" height="200px" borderRadius="8px" />
            </div>
            <div className="nft__item_info">
              <Skeleton width="70%" height="18px" borderRadius="4px" />
              <br />
              <Skeleton width="35%" height="16px" borderRadius="4px" />
            </div>
          </div>
        </div>
      )) : !error && explore.slice(0, visibleCount).map((explore, index) => (
        <div
          key={index}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to={`/author/${explore.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src={explore.authorImage} alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
            <Countdown expiryDate={explore.expiryDate} />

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
              <Link to={`/item-details/${explore.nftId}`}>
                <img src={explore.nftImage} className="lazy nft__item_preview" alt="" />
              </Link>
            </div>
            <div className="nft__item_info">
              <Link to={`/item-details/${explore.nftId}`}>
                <h4>{explore.title}</h4>
              </Link>
              <div className="nft__item_price">{explore.price} ETH</div>
              <div className="nft__item_like">
                <i className="fa fa-heart"></i>
                <span>{explore.likes}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      {!loading && !error && visibleCount < explore.length && (
        <div className="col-md-12 text-center">
          <button type="button" id="loadmore" className="btn-main lead" onClick={() => setVisibleCount((count) => count + 4)}>
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
