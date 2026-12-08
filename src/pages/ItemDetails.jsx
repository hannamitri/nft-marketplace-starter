import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";
import Skeleton from "../components/UI/Skeleton";
import useMinimumLoadingDuration from "../hooks/useMinimumLoadingDuration";

const ItemDetails = () => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const isLoading = useMinimumLoadingDuration(isImageLoaded);

  useEffect(() => {
    window.scrollTo(0, 0);

    const image = new Image();
    const finishLoading = () => setIsImageLoaded(true);

    image.onload = finishLoading;
    image.onerror = finishLoading;
    image.src = nftImage;

    if (image.complete) {
      finishLoading();
    }

    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, []);

  if (isLoading) {
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <div id="top"></div>
          <section aria-label="section" className="mt90 sm-mt-0">
            <div className="container">
              <div
                className="row item-details-skeleton"
                aria-busy="true"
                role="status"
                aria-label="Loading item details"
              >
                <div className="col-md-6 text-center">
                  <Skeleton width="100%" height="290px" borderRadius="8px" />
                </div>
                <div className="col-md-6">
                  <div className="item_info">
                    <div className="item-details-skeleton__title">
                      <Skeleton width="70%" height="24px" />
                    </div>
                    <div className="item_info_counts item-details-skeleton__counts">
                      <Skeleton width="45px" height="14px" borderRadius="3px" />
                      <Skeleton width="45px" height="14px" borderRadius="3px" />
                    </div>
                    <div className="item-details-skeleton__description">
                      <Skeleton width="100%" height="12px" />
                      <Skeleton width="92%" height="12px" />
                      <Skeleton width="65%" height="12px" />
                    </div>
                    <div className="item-details-skeleton__group">
                      <h6>Owner</h6>
                      <div className="item-details-skeleton__person">
                        <Skeleton width="30px" height="30px" borderRadius="50%" />
                        <Skeleton width="75px" height="14px" />
                      </div>
                    </div>
                    <div className="item-details-skeleton__group">
                      <h6>Creator</h6>
                      <div className="item-details-skeleton__person">
                        <Skeleton width="30px" height="30px" borderRadius="50%" />
                        <Skeleton width="75px" height="14px" />
                      </div>
                    </div>
                    <h6>Price</h6>
                    <Skeleton width="45px" height="14px" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={nftImage}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt=""
                />
              </div>
              <div className="col-md-6">
                <div className="item_info">
                  <h2>Rainbow Style #194</h2>

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      100
                    </div>
                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      74
                    </div>
                  </div>
                  <p>
                    doloremque laudantium, totam rem aperiam, eaque ipsa quae ab
                    illo inventore veritatis et quasi architecto beatae vitae
                    dicta sunt explicabo.
                  </p>
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to="/author">
                            <img className="lazy" src={AuthorImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to="/author">Monica Lucas</Link>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to="/author">
                            <img className="lazy" src={AuthorImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to="/author">Monica Lucas</Link>
                        </div>
                      </div>
                    </div>
                    <div className="spacer-40"></div>
                    <h6>Price</h6>
                    <div className="nft-item-price">
                      <img src={EthImage} alt="" />
                      <span>1.85</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
