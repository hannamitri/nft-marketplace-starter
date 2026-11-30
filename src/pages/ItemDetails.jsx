import { useState, useEffect } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import Axios from "axios";
import Skeleton from "../components/UI/Skeleton.jsx";

const ItemDetails = () => {
  const { nftId } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await Axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails",
          { params: { nftId: nftId } },
        );
        if (response.data && response.data.nftId) {
          setItem(response.data);
        } else {
          setItem(null);
          setError("Item not found");
        }
      } catch (err) {
        setError("Could not load this item.");
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [nftId]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            {error && (
              <div className="text-center">
                <h4>{error}</h4>
              </div>
            )}
            {!error &&
              (loading ? (
                <div className="row" aria-busy="true">
                  <div className="col-md-6 text-center">
                    <Skeleton width="100%" height="500px" borderRadius="8px" />
                  </div>
                  <div className="col-md-6">
                    <div className="item_info">
                      <div>
                        <Skeleton
                          width="70%"
                          height="36px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "16px" }}>
                        <Skeleton
                          width="120px"
                          height="18px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "24px" }}>
                        <Skeleton
                          width="100%"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="100%"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="60%"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "32px" }}>
                        <Skeleton
                          width="60px"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="180px"
                          height="40px"
                          borderRadius="20px"
                        />
                      </div>
                      <div style={{ marginTop: "24px" }}>
                        <Skeleton
                          width="60px"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="180px"
                          height="40px"
                          borderRadius="20px"
                        />
                      </div>
                      <div style={{ marginTop: "32px" }}>
                        <Skeleton
                          width="60px"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="100px"
                          height="24px"
                          borderRadius="4px"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="row">
                  <div className="col-md-6 text-center">
                    <img
                      src={item.nftImage}
                      className="img-fluid img-rounded mb-sm-30 nft-image"
                      alt={item.title}
                    />
                  </div>
                  <div className="col-md-6">
                    <div className="item_info">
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
                          <img src={EthImage} alt="" />
                          <span>{item.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
