import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import $ from "jquery";
import Skeleton from "../UI/Skeleton";

window.$ = window.jQuery = $;
const OwlCarousel = require("react-owl-carousel");

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const fetchCollections = async () => {
      try {
        const response = await fetch(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("The Hot Collections API returned an invalid response");
        }

        if (isMounted) {
          setCollections(data);
          setError("");
        }
      } catch (fetchError) {
        if (isMounted && fetchError.name !== "AbortError") {
          setError("Unable to load hot collections.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCollections();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {loading && (
            <div
              className="col-lg-12 hot-collections-skeleton"
              role="status"
              aria-label="Loading hot collections"
            >
              <span className="sr-only">Loading hot collections...</span>
              {new Array(4).fill(0).map((_, index) => (
                <div
                  className="hot-collection-item"
                  key={`collection-skeleton-${index}`}
                  aria-hidden="true"
                >
                  <div className="nft_coll hot-collection-skeleton-card">
                    <div className="nft_wrap">
                      <Skeleton width="100%" height="200px" borderRadius="10px 10px 0 0" />
                    </div>
                    <div className="nft_coll_pp">
                      <Skeleton width="60px" height="60px" borderRadius="50%" />
                    </div>
                    <div className="nft_coll_info">
                      <Skeleton width="65%" height="19px" borderRadius="4px" />
                      <Skeleton width="32%" height="16px" borderRadius="4px" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {error && (
            <div className="col-lg-12 text-center" role="alert">
              <p>{error}</p>
            </div>
          )}
          {!loading && !error && collections.length === 0 && (
            <div className="col-lg-12 text-center">
              <p>No hot collections available.</p>
            </div>
          )}
          {!loading && !error && collections.length > 0 && (
            <OwlCarousel
              className="owl-theme hot-collections-carousel"
              items={4}
              loop
              nav
              dots={false}
              margin={0}
              mouseDrag
              touchDrag
              navText={[
                '<i class="fa fa-angle-left" aria-hidden="true"></i><span class="sr-only">Previous</span>',
                '<i class="fa fa-angle-right" aria-hidden="true"></i><span class="sr-only">Next</span>',
              ]}
              responsive={{
                0: { items: 1 },
                576: { items: 2 },
                992: { items: 3 },
                1200: { items: 4 },
              }}
            >
              {collections.map((collection) => (
                <div className="hot-collection-item" key={collection.id}>
                  <div className="nft_coll">
                    <div className="nft_wrap">
                      <Link to={`/item-details/${collection.nftId}`}>
                        <img
                          src={collection.nftImage}
                          className="lazy img-fluid"
                          alt={collection.title}
                        />
                      </Link>
                    </div>
                    <div className="nft_coll_pp">
                      <Link to={`/author/${collection.authorId}`}>
                        <img
                          className="lazy pp-coll"
                          src={collection.authorImage}
                          alt={`${collection.title} author`}
                        />
                      </Link>
                      <i className="fa fa-check"></i>
                    </div>
                    <div className="nft_coll_info">
                      <Link to={`/item-details/${collection.nftId}`}>
                        <h4>{collection.title}</h4>
                      </Link>
                      <span>ERC-{collection.code}</span>
                    </div>
                  </div>
                </div>
              ))}
            </OwlCarousel>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
