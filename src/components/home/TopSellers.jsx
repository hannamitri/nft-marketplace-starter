import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import axios from "axios";




const TopSellers = () => {
  const [nfts, setNfts] = useState([]);
    const [skeleton, setSkeleton] = useState(true);
    async function nftTopSellers() {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers",
      );
      setNfts(response.data);
      setSkeleton(true);
    }
    useEffect(() => {
      setSkeleton(false);
      nftTopSellers();
    }, []);

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-md-12">
            <ol className="author_list">
              { !skeleton ? (new Array(12).fill(0).map((_, index) => (
                <li key={index}>
                  <div className="author_list_pp skeleton-circle">
                    <Link to="/author">
                      <img
                        className="lazy pp-author skeleton-gray"
                        src=""
                        alt=""
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>
                  <div className="author_list_info skeleton-box-gray">
                    <Link to="/author"></Link>Empty text
                  </div>
                </li>
              ))) : (nfts.map((nft) => (
                <li key={nft.id}>
                  <div className="author_list_pp">
                    <Link to={`/author/${nft.authorId}`}>
                      <img
                        className="lazy pp-author"
                        src={nft.authorImage}
                        alt=""
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>
                  <div className="author_list_info">
                    <Link to={`/author/${nft.authorId}`}>{nft.authorName}</Link>
                    <span>{nft.price} ETH</span>
                  </div>
                </li>
              ))) }
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
