import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import Countdown from "../home/Countdown";

const EXPLORE_URL =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

const ExploreItems = () => {
  const [collections, setExploreItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    async function getExploreItems() {
      try {
        const response = await axios.get(EXPLORE_URL, {
          params: filter ? { filter } : {},
        });

        setExploreItems(response.data);
      } catch {
        setError("Could not load explore items");
      } finally {
        setLoading(false);
      }
    }

    getExploreItems();
  }, [filter]);

  function handleFilterChange(event) {
    setFilter(event.target.value);
    setVisibleCount(8);
  }

  return (
    <>
      <div>
        <label htmlFor="filter-items">Sort items:</label>
        <select id="filter-items" value={filter} onChange={handleFilterChange}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {error && <p role="alert">{error}</p>}

      <div className="row">
        {loading
          ? Array.from({ length: 8 }, (_, index) => (
              <div
                className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12 explore-item-slide"
                key={`skeleton-${index}`}
              >
                <div className="nft__item skeleton-card" aria-hidden="true">
                  <div className="skeleton-block skeleton-image" />
                  <div className="skeleton-block skeleton-avatar" />
                  <div className="skeleton-block skeleton-title" />
                  <div className="skeleton-block skeleton-code" />
                </div>
              </div>
            ))
          : collections.slice(0, visibleCount).map((item) => (
              <div
                key={item.id}
                className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12 explore-item-slide"
                style={{ display: "block", backgroundSize: "cover" }}
              >
                <div className="nft__item">
                  <div className="author_list_pp">
                    <Link
                      to={`/author/${item.authorId}`}
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                    >
                      <img className="lazy" src={item.authorImage} alt="" />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>
                  <Countdown expiryDate={item.expiryDate} />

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
                        alt=""
                      />
                    </Link>
                  </div>
                  <div className="nft__item_info">
                    <Link to={`/item-details/${item.nftId}`}>
                      <h4>{item.title}</h4>
                    </Link>
                    <div className="nft__item_price">{item.price}</div>
                    <div className="nft__item_like">
                      <i className="fa fa-heart"></i>
                      <span>{item.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        {visibleCount < collections.length && (
          <div className="col-md-12 text-center">
            <button
              type="button"
              id="loadMore"
              className="btn-main lead"
              onClick={() => setVisibleCount((count) => count + 4)}
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ExploreItems;
