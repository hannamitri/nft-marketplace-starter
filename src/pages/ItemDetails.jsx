import React, { useEffect, useState, useRef } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";

const Skeleton = () => (
  <div className="skeleton">
    <div className="skeleton-col-md-6"></div>
    <div className="skeleton-item_info"></div>
    <div className="skeleton-parr"></div>
    <div className="skeleton-author"></div>
  </div>
);

const ItemDetails = () => {
  const { nftId, nftImage } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    async function fetchData() {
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
                  <Link to={`/item-details/?nftId=${item.id}`}>
                    <img
                      src={item.nftImage}
                      className="img-fluid img-rounded mb"
                      alt="NFT"
                    />
                  </Link>
                ) : (
                  <p>Loading ...</p>
                )}
              </div>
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
                          <img
                            className="lazy"
                            src={item?.authorImage || AuthorImage}
                            alt="Author"
                          />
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
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
