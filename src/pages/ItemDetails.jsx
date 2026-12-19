import React, { useEffect, useState, useRef } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import Skeleton from "../components/UI/Skeleton";

const ItemDetails = () => {
  const { nftId, nftImage } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails/?nftId=${nftId}&apikey=39924405`,
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setItem(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    window.scrollTo(0, 0);
  }, [nftId]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                {item && item.nftImage ? (
                  <img
                    src={item.nftImage}
                    className="img-fluid img-rounded mb-sm-30 nft-image"
                    alt="NFT"
                  />
                ) : (
                  <Skeleton width="100%" height="400px" />
                )}
              </div>

              <div className="col-md-6">
                <div className="item_info">
                  {item ? (
                    <h2>
                      {item.title}#{item.tag}
                    </h2>
                  ) : (
                    <Skeleton width="300px" height="40px" />
                  )}

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      {loading ? (
                        <Skeleton width="70px" height="20px" />
                      ) : (
                        <>
                          <i className="fa fa-eye"></i>
                          {item?.views}
                        </>
                      )}
                    </div>
                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {item?.likes}
                    </div>
                  </div>

                  {loading ? (
                    <Skeleton width="100%" height="100px" />
                  ) : (
                    <p>{item.description}</p>
                  )}

                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          {loading ? (
                            <Skeleton
                              width="60px"
                              height="60px"
                              borderRadius="50%"
                            />
                          ) : (
                            <Link to={`/author/${item?.ownerName}`}>
                              {item && (
                                <>
                                  <img
                                    className="lazy"
                                    src={item.ownerImage || AuthorImage}
                                    alt=""
                                    style={{
                                      position: "relative",
                                      
                                    }}
                                  />
                                  
                                  <i
                                    className="fa fa-check"
                                    style={{
                                      position: "absolute",
                                      bottom: 0,
                                      right: 0,
                                    }}
                                  ></i>
                                </>
                              )}
                            </Link>
                          )}
                        </div>
                        <div className="author_list_info">
                          {loading ? (
                            <Skeleton width="100px" height="20px" />
                          ) : (
                            item && (
                              <Link to={`/author/${item.ownerName}`}>
                                {item.ownerName}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div></div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          {loading ? (
                            <Skeleton
                              width="60px"
                              height="60px"
                              borderRadius="50%"
                            />
                          ) : (
                            <Link to="/author">
                              <img
                                className="lazy"
                                src={item?.creatorImage || AuthorImage}
                                alt=""
                              />
                              <i className="fa fa-check"></i>
                            </Link>
                          )}
                        </div>
                        <div className="author_list_info">
                          {loading ? (
                            <Skeleton width="100px" height="20px" />
                          ) : (
                            item && (
                              <Link to={`/author/${item?.creatorName}`}>
                                {item?.creatorName}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="spacer-40"></div>
                    <h6>Price</h6>

                    <div className="nft-item-price">
                      {loading ? (
                        <Skeleton width="60px" height="40px" />
                      ) : (
                        <>
                          <img src={EthImage} alt="" />
                          <span>{item?.price}</span>
                        </>
                      )}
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
