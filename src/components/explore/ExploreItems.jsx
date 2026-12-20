import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Countdown from "../UI/Countdown";
import Skeleton from "../UI/Skeleton";

const ExploreItems = () => {
  const [explore, setExplore] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + 4);
  };
  const [filter, setFilter] = useState("");
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const fetchData = async () => {
      try {
        const url = filter
          ? `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`
          : "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";
        const response = await axios.get(url);

        if (mountedRef.current) {
          setExplore(response.data);
        }
      } catch (error) {
        console.error("Error fetching exploreitems:", error);
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mountedRef.current = false;
    };
  }, [filter]);

  const handleFilterChange = (event) => {
    setVisibleCount(8);
    setIsLoading(true);
    setFilter(event.target.value);
  };

  return (
    <>
      <div>
        <select id="filter-items" value={filter} onChange={handleFilterChange}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {isLoading
        ? new Array(8).fill(0).map((_, index) => (
            <div
              key={index}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <div
                className="nft__item skeleton-box"
                style={{ width: "100%", height: "400px" }}
              >
                <div className="author_list_pp">
                  <Skeleton width="50px" height="50px" borderRadius="50%" />
                </div>
              </div>
            </div>
          ))
        : explore.slice(0, visibleCount).map((item) => (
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
                    <img className="lazy" src={item.authorImage} alt="" />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>

                {item.expiryDate && (
                  <div className="de_countdown">
                    <Countdown expiryDate={item.expiryDate} />
                  </div>
                )}

                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <a
                          href="#"
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.preventDefault()}
                        >
                          <i className="fa fa-facebook fa-lg"></i>
                        </a>

                        <a
                          href="#"
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.preventDefault()}
                        >
                          <i className="fa fa-twitter fa-lg"></i>
                        </a>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                          <i className="fa fa-envelope fa-lg"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <Link to={`/item-details/${item.id}`}>
                    <img
                      src={item.nftImage}
                      className="lazy nft__item_preview"
                      alt=""
                    />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to={`/item-details/${item.id}`}>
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

      {!isLoading && visibleCount < explore.length && (
        <div
          className="load-more-button"
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <button
            onClick={handleLoadMore}
            style={{
              backgroundColor: "#8364E2",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
            }}
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
