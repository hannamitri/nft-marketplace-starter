import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef } from "react";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sliderRef = useRef(null);

  const settings = {
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  useEffect(() => {
    async function getCollections() {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
        );
        setCollections(response.data);
      } catch (error) {
        setError("Could not load collections");
      } finally {
        setLoading(false);
      }
    }
    getCollections();
  }, []);

  if (error) return <p> {error}</p>;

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
          <div className="hot-collections-carousel">
            <Slider ref={sliderRef} {...settings}>
              {loading 
                ? Array.from({ length: 8 }, (_, index) => (
                  <div className="hot-collection-slide" key=  {`skeleton-${index}`}>
                    <div className="nft_coll skeleton-card" aria-hidden="true">
                      <div className="skeleton-block skeleton-image" />
                      <div className="skeleton-block skeleton-avatar" />
                      <div className="skeleton-block skeleton-title" />
                      <div className="skeleton-block skeleton-code" />
                    </div>
                  </div>
              ))
              : collections.map((collection) => (
                <div className="hot-collection-slide" key={collection.id}>
                  <div className="nft_coll">
                    <div className="nft_wrap">
                      <Link to="/item-details">
                        <img
                          src={collection.nftImage || nftImage}
                          className="lazy img-fluid"
                          alt={collection.title}
                        />
                      </Link>
                    </div>

                    <div className="nft_coll_pp">
                      <Link to={`/author/${collection.authorId}`}>
                        <img
                          className="lazy pp-coll"
                          src={collection.authorImage || AuthorImage}
                          alt=""
                        />
                      </Link>
                      <i className="fa fa-check"></i>
                    </div>

                    <div className="nft_coll_info">
                      
                      <Link to="/explore">
                        <h4>{collection.title}</h4>
                        <p>{collection.authorName}</p>
                      </Link>
                      <span>ERC-{collection.code}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>

            <div className="hot-collections-controls">
              <button
                className="hot-collections-next"
                type="button"
                onClick={() => sliderRef.current?.slickNext()}
                aria-label="Show next collection"
              >
                <i className="fa fa-angle-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;



// fetched from an api
// made it responsive
// added a carousel using react-slick
// added skeleton loading state 
