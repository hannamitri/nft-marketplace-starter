import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";

const ItemDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    async function fetchItem() {
      setLoading(true);

      try {
        const { data } = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails",
          { params: { nftId: id } }
        );

        setItem(data);
      } catch (error) {
        console.error("Error fetching item:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchItem();
  }, [id]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                {loading ? (
                  <Skeleton width="100%" height="450px" borderRadius="8px" />
                ) : (
                  <img
                      data-aos="fade-up"
                      data-aos-offset="0"
                      data-aos-duration="1500"
                      src={item?.nftImage}
                    className="img-fluid img-rounded mb-sm-30 nft-image"
                    alt={item?.title}
                  />
                )}
              </div>
              <div className="col-md-6">
                <div className="item_info" data-aos="fade-up" data-aos-offset="0" data-aos-duration="1500" data-aos-delay="200">
                  <h2>
                    {loading ? (
                      <Skeleton width="80%" height="36px" />
                    ) : (
                      item && `${item.title} #${item.tag}`
                    )}
                  </h2>

                  <div className="item_info_counts">
                  <div className="item_info_views">
                    <i className="fa fa-eye"></i>
                    {loading ? (
                      <Skeleton width="30px" height="15px" />
                    ) : (
                      item?.views
                    )}
                  </div>
                  <div className="item_info_like">
                    <i className="fa fa-heart"></i>
                    {loading ? (
                      <Skeleton width="30px" height="15px" />
                    ) : (
                      item?.likes
                    )}
                  </div>
                </div>
                  {loading ? (
                    <div>
                      <Skeleton width="100%" height="18px" />
                      <Skeleton width="100%" height="18px" />
                      <Skeleton width="75%" height="18px" />
                    </div>
                  ) : (
                    <p>{item?.description}</p>
                  )}
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        {loading ? (
                          <>
                            <div className="author_list_pp">
                              <Skeleton width="50px" height="50px" borderRadius="50%" />
                            </div>
            <div className="author_list_info">
              <Skeleton width="120px" height="18px" />
            </div>
          </>
        ) : item ? (
          <>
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
          </>
        ) : null}
</div>
                    </div>
                    <div></div>
                  </div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                      {loading ? (
                        <>
                          <div className="author_list_pp">
                            <Skeleton width="50px" height="50px" borderRadius="50%" />
                          </div>
                          <div className="author_list_info">
                            <Skeleton width="120px" height="18px" />
                          </div>
                        </>
                      ) : item ? (
                        <>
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
                        </>
                      ) : null}
                    </div>
                  </div>
                  <div className="spacer-40"></div>
                    <h6>Price</h6>
                    <div className="nft-item-price">
                      <img src={EthImage} alt="" />
                      {loading ? (
                        <Skeleton width="70px" height="24px" />
                      ) : (
                        <span>{item?.price}</span>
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
