import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const TopSellers = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let timer;

    async function fetchData() {
      setLoading(true)

      const response = await fetch(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers"
      );

      const result = await response.json();
      setData(result);

      timer = setTimeout(() => {
        setLoading(false);
      }, 2000); 
    }

    fetchData();

    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
  AOS.init({
    duration: 1000,
    easing: "ease-in-out",
  });
}, []);

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div data-aos="fade-up" className="col-md-12">
            <div className="text-center">
              <h2 data-aos="fade-up">Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
         <div data-aos="fade-up" className="col-md-12">
            <ol className="author_list">


              {loading ? (new Array(12).fill(0).map((_, index) => (
                <li key={index}>
                  <div className="author_list_pp">
                    <div className="skeleton"></div>
                  </div>
                </li>
              ))
            ) : (
              data.map((item, index) => {
                return (
                  <li key={index}>
                  <div className="author_list_pp">
                    <Link to={`/author/${item.authorId}`}>
                      <img
                        className="lazy pp-author"
                        src={item.authorImage}
                        alt=""
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>
                  <div className="author_list_info">
                    <Link to={`/author/${item.authorId}`}>{item.authorName}</Link>
                    <span>{item.price} ETH</span>
                  </div></li>
                )
              })
            )}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
