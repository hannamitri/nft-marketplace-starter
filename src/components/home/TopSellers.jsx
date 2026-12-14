import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";

const TopSellers = () => {
  const [topSellers, setTopSellers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers",
        );

        if (mountedRef.current) {
          setTopSellers(response.data);
        }
      } catch (error) {
        console.error("Error fetching top sellers:", error);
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
  }, []);

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-md-12">
            <ol className="author_list">
              {(isLoading ? new Array(12).fill(0) : topSellers).map(
                (item, index) => (
                  <li key={isLoading ? index : item.authorId || index}>
                    <div className="author_list_pp">
                      <Link to={`/author/${isLoading ? "" : item.authorId}`}>
                        {isLoading ? (
                          <div
                            className="lazy pp-author skeleton-box"
                            style={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "50%",
                            }}
                          ></div>
                        ) : (
                          <img
                            className="lazy pp-author"
                            src={item.authorImage || AuthorImage}
                            alt={item.authorName || "Author"}
                          />
                        )}
                        <i className="fa fa-check"></i>
                      </Link>
                    </div>
                    <div
                      className="author_list_info"
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      {isLoading ? (
                        <>
                          <div
                            className="skeleton-box"
                            style={{ width: "100px", height: "20px" }}
                          ></div>
                          <div
                            className="skeleton-box"
                            style={{
                              width: "60px",
                              height: "20px",
                              marginTop: "8px",
                            }}
                          ></div>
                        </>
                      ) : (
                        <>
                          <Link to={`/author/${item.authorId}`}>
                            {item.authorName}
                          </Link>
                          <span>{item.price} ETH</span>
                        </>
                      )}
                    </div>
                  </li>
                ),
              )}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
