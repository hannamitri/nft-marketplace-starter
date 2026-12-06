import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError(false);
      setVisibleCount(8);

      try {
        const url = filter
          ? `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`
          : "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch explore items");
        }

        const data = await response.json();

        setItems(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        console.error("Error fetching explore items:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [filter]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getCountdown = (expiryDate) => {
    const remaining = Number(expiryDate) - currentTime;

    if (!expiryDate || remaining <= 0) {
      return "Expired";
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {loading && (
        <div className="col-md-12 text-center">
          <p>Loading items...</p>
        </div>
      )}

      {error && (
        <div className="col-md-12 text-center">
          <p>Unable to load items. Please try again.</p>
        </div>
      )}

      {!loading &&
        !error &&
        items.slice(0, visibleCount).map((item) => (
          <div
            key={item.id}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{ display: "block", backgroundSize: "cover" }}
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
                    alt={item.title}
                  />
                  <i className="fa fa-check"></i>
                </Link>
              </div>

              <div className="de_countdown">
                {getCountdown(item.expiryDate)}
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

                <Link to="/item-details">
                  <img
                    src={item.nftImage || nftImage}
                    className="lazy nft__item_preview"
                    alt={item.title}
                  />
                </Link>
              </div>

              <div className="nft__item_info">
                <Link to="/item-details">
                  <h4>{item.title}</h4>
                </Link>

                <div className="nft__item_price">
                  {Number(item.price).toFixed(2)} ETH
                </div>

                <div className="nft__item_like">
                  <i className="fa fa-heart"></i>
                  <span>{item.likes}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

      {!loading && !error && items.length === 0 && (
        <div className="col-md-12 text-center">
          <p>No items found.</p>
        </div>
      )}

      {!loading && !error && visibleCount < items.length && (
        <div className="col-md-12 text-center">
          <button
            className="btn-main"
            onClick={() => setVisibleCount((previous) => previous + 8)}
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
