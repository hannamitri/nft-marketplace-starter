import React, { useState, useEffect } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";
import AOS from "aos";

const ItemDetails = () => {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [liked, setLiked] = useState(false);

  useEffect(() => {
  window.scrollTo(0, 0);
  setLiked(false);

  async function fetchItem() {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails?nftId=${id}`
      );
console.log("NFT ID:", id);
console.log("Item data:", response.data);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setItem(response.data);

    } catch (error) {
      console.error(error);
      setError("Failed to load NFT details.");
    } finally {
      setLoading(false);
    }
  }

  fetchItem();
}, [id]);

useEffect(() => {
  if (!loading && item) {
    AOS.refreshHard();
  }
}, [loading, item]);

  function handleLike() {
    setLiked((prev) => !prev);
  }

 return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              {loading ? (
                <>
                  <div className="col-md-6 text-center">
                    <Skeleton width="100%" height="500px" borderRadius="15px" />
                  </div>

                  <div className="col-md-6">
                    <div className="item_details_skeleton">
                      <Skeleton width="80%" height="35px" borderRadius="5px" />

                      <div className="item_counts_skeleton">
                        <Skeleton width="60px" height="25px" />
                        <Skeleton width="60px" height="25px" />
                      </div>

                      <Skeleton width="100%" height="18px" />
                      <Skeleton width="90%" height="18px" />
                      <Skeleton width="75%" height="18px" />

                      <Skeleton width="70px" height="20px" />

                      <div className="item_author_skeleton">
                        <Skeleton
                          width="50px"
                          height="50px"
                          borderRadius="50%"
                        />
                        <Skeleton width="150px" height="20px" />
                      </div>

                      <Skeleton width="70px" height="20px" />

                      <div className="item_author_skeleton">
                        <Skeleton
                          width="50px"
                          height="50px"
                          borderRadius="50%"
                        />
                        <Skeleton width="150px" height="20px" />
                      </div>

                      <Skeleton width="60px" height="20px" />
                      <Skeleton width="100px" height="35px" />
                    </div>
                  </div>
                </>
              ) : error || !item ? (
                <div className="col-md-12 text-center">
                  <h2>{error || "NFT not found."}</h2>
                </div>
              ) : (
                <>
                  <div className="col-md-6 text-center" data-aos="fade-right">
                    <img
                      src={item.nftImage}
                      className="img-fluid img-rounded mb-sm-30 nft-image"
                      alt={item.title}
                    />
                  </div>

                  <div className="col-md-6">
                    <div className="item_info" data-aos="fade-left">
                      <h2>
                        {item.title} #{item.tag}
                      </h2>

                      <div className="item_info_counts">
                        <div className="item_info_views">
                          <i className="fa fa-eye"></i>
                          {item.views}
                        </div>

                        <button
                          className={`item_info_like ${liked ? "liked" : ""}`}
                          onClick={handleLike}
                          aria-pressed={liked}
                          aria-label={liked ? "Unlike NFT" : "Like NFT"}
                        >
                          <i className="fa fa-heart"></i>
                          {Number(item.likes) + (liked ? 1 : 0)}
                        </button>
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
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
