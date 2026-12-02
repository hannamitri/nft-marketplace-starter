import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";
import axios from "axios";
import AOS from "aos";

const TopSellers = () => {
  const [loading, setLoading] = useState(true);
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    axios
      .get("https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers")
      .then((res) => {
        console.log(res.data);
        setSellers(res.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2 data-aos="fade-up">Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          <div className="col-md-12">
            <ol className="author_list">
            {loading ? (
  Array.from({ length: 12 }).map((_, index) => (
    <li key={index}>
      <div className="author_list_pp">
        <Skeleton
          width="50px"
          height="50px"
          borderRadius="50%"
        />
      </div>

      <div className="author_list_info">
        <Skeleton width="110px" height="16px" />
        <br />
        <Skeleton width="65px" height="12px" />
      </div>
    </li>
  ))
) : (
              sellers.map((seller, index) => (
                <li key={index}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 200}>
                  <div className="author_list_pp">
                    <Link to={`/author/${seller.authorId}`}>
                      <img
                        className="lazy pp-author"
                        src={seller.authorImage}
                        alt={seller.authorName}
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>

                  <div className="author_list_info">
                    <Link to={`/author/${seller.authorId}`}>
                      {seller.authorName}
                    </Link>
                    <span>{seller.price} ETH</span>
                  </div>
                </li>
              )))}

            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;