import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";

const TopSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await fetch(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch top sellers");
        }

        const data = await response.json();
        setSellers(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Error fetching top sellers:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSellers();
  }, []);

  const renderSkeletonSellers = () => {
    return Array.from({ length: 8 }).map((_, index) => (
      <li className="top-seller-skeleton-row" key={`seller-skeleton-${index}`}>
        <div className="top-seller-skeleton-avatar" />

        <div className="top-seller-skeleton-info">
          <div className="top-seller-skeleton-name" />
          <div className="top-seller-skeleton-price" />
        </div>
      </li>
    ));
  };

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
              {loading && renderSkeletonSellers()}

              {error && (
                <li className="top-seller-message">
                  Unable to load top sellers. Please try again later.
                </li>
              )}

              {!loading &&
                !error &&
                sellers.map((seller) => (
                  <li key={seller.id}>
                    <div className="author_list_pp">
                      <Link to={`/author/${seller.authorId}`}>
                        <img
                          className="lazy pp-author"
                          src={seller.authorImage || AuthorImage}
                          alt={seller.authorName}
                        />
                        <i className="fa fa-check"></i>
                      </Link>
                    </div>

                    <div className="author_list_info">
                      <Link to={`/author/${seller.authorId}`}>
                        {seller.authorName}
                      </Link>
                      <span>{Number(seller.price).toFixed(2)} ETH</span>
                    </div>
                  </li>
                ))}

              {!loading && !error && sellers.length === 0 && (
                <li className="top-seller-message">
                  No top sellers are available right now.
                </li>
              )}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
