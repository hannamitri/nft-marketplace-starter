import React from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import Skeleton from "../UI/Skeleton";

const TopSellers = ({data, loading}) => {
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
              {!loading ? data.map((item) => (
                <li key={item.id}>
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
                    <Link to="/author">{item.authorName}</Link>
                    <span>{item.price} ETH </span>
                  </div>
                </li> 
              )): (new Array(12).fill(0).map((_, index) => (<div key={index} style={{marginBottom: 20}}><Skeleton
                    skeleton-box
                    width="250px"
                    height="100px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  /></div>)))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
