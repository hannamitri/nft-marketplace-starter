import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";

const ItemDetails = () => {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    axios
      .get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails",
        {
          params: { nftId: id },
        }
      )
      .then((res) => {
        console.log("NFT details:", res.data);
        setItem(res.data);
      })
      .catch((error) => {
        console.error("Error fetching NFT details:", error);
        setItem(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

 if (!loading && !item) {
  return <div>NFT not found.</div>;
}

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                {loading ? (
                  <div className="item-details-skeleton-image">
                    <Skeleton
                      width="100%"
                      height="100%"
                      borderRadius="10px"
                    />
                  </div>
                ) : (
                  <img
                    src={item.nftImage}
                    className="img-fluid img-rounded mb-sm-30 nft-image"
                    alt={item.title}
                  />
                )}
              </div>
              <div className="col-md-6">
              <div className="item_info">
                {loading ? (
                  <>
                    {/* NFT title skeleton */}
                    <h2>
                      <Skeleton width="80%" height="36px" />
                    </h2>

                    {/* Views and likes skeleton */}
                    <div className="item_info_counts">
                      <Skeleton
                        width="65px"
                        height="25px"
                        borderRadius="20px"
                      />

                      <Skeleton
                        width="65px"
                        height="25px"
                        borderRadius="20px"
                      />
                    </div>

                    {/* Description skeleton */}
                    <div className="item-description-skeleton">
                      <Skeleton width="100%" height="16px" />
                      <Skeleton width="95%" height="16px" />
                      <Skeleton width="100%" height="16px" />
                      <Skeleton width="60%" height="16px" />
                    </div>

                    {/* Owner skeleton */}
                    <div className="mr40">
                      <h6>Owner</h6>

                      <div className="item-author-skeleton">
                        <Skeleton
                          width="50px"
                          height="50px"
                          borderRadius="50%"
                        />

                        <Skeleton width="120px" height="18px" />
                      </div>
                    </div>

                    {/* Creator skeleton */}
                    <div className="de_tab tab_simple">
                      <div className="de_tab_content">
                        <h6>Creator</h6>

                        <div className="item-author-skeleton">
                          <Skeleton
                            width="50px"
                            height="50px"
                            borderRadius="50%"
                          />

                          <Skeleton width="140px" height="18px" />
                        </div>
                      </div>

                      <div className="spacer-40"></div>

                      {/* Price skeleton */}
                      <h6>Price</h6>

                      <div className="nft-item-price">
                        <Skeleton width="90px" height="28px" />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <h2>{item.title}</h2>

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      {item.views}
                    </div>

                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {item.likes}
                    </div>
                  </div>
                  <p>{item.description}</p>
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>

                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${item.ownerId}`}>
                            <img
                              className="lazy"
                              src={item.ownerImage}
                              alt={item.ownerName}
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>

                        <div className="author_list_info">
                          <Link to={`/author/${item.ownerId}`}>
                            {item.ownerName}
                          </Link>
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
                        <Link to={`/author/${item.creatorId}`}>
                          <img
                            className="lazy"
                            src={item.creatorImage}
                            alt={item.creatorName}
                          />
                          <i className="fa fa-check"></i>
                        </Link>
                      </div>

                      <div className="author_list_info">
                        <Link to={`/author/${item.creatorId}`}>
                          {item.creatorName}
                        </Link>
                      </div>
                    </div>
                  </div>
                    <div className="spacer-40"></div>
                              <h6>Price</h6>

          <div className="nft-item-price">
            <img src={EthImage} alt="Ethereum" />
            <span>{item.price}</span>
          </div>
        </div>
                     </>
                )}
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
