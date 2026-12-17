import React, {useEffect, useState} from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import HotCollectionsSkeleton from "../UI/HotCollectionsSkeleton";


const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCollections() {
    try {
      setLoading(true);
    
    const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setCollections(response.data);
  }
  catch (error) {
      }  finally {
        setLoading(false);
      }
    }

   useEffect(() => {
    fetchCollections();
  }, []);

   const [sliderRef, instanceRef] = useKeenSlider({
  loop: true,
  slides: {
    perView: 4,
    spacing: 20,
  },
  breakpoints: {
    "(max-width: 992px)": {
      slides: {
        perView: 3,
        spacing: 15,
      },
    },
    "(max-width: 768px)": {
      slides: {
        perView: 2,
        spacing: 15,
      },
    },
    "(max-width: 480px)": {
      slides: {
        perView: 1,
        spacing: 10,
      },
    },
  },
});
    
    useEffect(() => {
  instanceRef.current?.update();
}, [collections, instanceRef]);

console.log("Skeleton is rendering");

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
        {loading ? (
  new Array(4).fill(0).map((_, index) => (
    <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
      <HotCollectionsSkeleton />
    </div>
  ))
) : (
<div className="carousel__container">
        <div ref={sliderRef} className="keen-slider">
          {(collections ?? []).map((collection) => (
            <div
              className="keen-slider__slide"
              key={collection.id}>
              <div className="nft_coll">
                <div className="nft_wrap">
                  <Link to={`/item-details/${collection.id}`}>
                    <img
                      src={collection.nftImage}
                      className="lazy img-fluid"
                      alt={collection.title}
                    />
                  </Link>
                </div>

                <div className="nft_coll_pp">
                  <Link to="/author">
                    <img
                      className="lazy pp-coll"
                      src={collection.authorImage}
                      alt=""
                    />
                  </Link>
                  <i className="fa fa-check"></i>
                </div>

                <div className="nft_coll_info">
                  <Link to="/explore">
                    <h4>{collection.title}</h4>
                  </Link>
                  <span>{collection.tokenType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
 <button
            className="carousel__arrow carousel__arrow--left"
            onClick={() => instanceRef.current?.prev()}
            aria-label="Previous collection"
          >
            &#10094;
          </button>

          <button
            className="carousel__arrow carousel__arrow--right"
            onClick={() => instanceRef.current?.next()}
            aria-label="Next collection"
          >
            &#10095;
          </button>
          </div>
)}
      </div>
    </div>
  </section>
);

};

export default HotCollections;
