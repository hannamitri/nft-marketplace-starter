import React, { useEffect, useState } from "react";
import SubHeader from "../images/subheader.jpg";
import ExploreItems from "../components/explore/ExploreItems";
import { getExploreItems } from "../services/api";

const Explore = () => {
  const [sortOption, setSortOption] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError(false);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const response = await getExploreItems(sortOption);
        setItems(response.data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [sortOption]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="subheader"
          className="text-light"
          style={{ background: `url("${SubHeader}") top` }}
        >
          <div className="center-y relative text-center">
            <div className="container">
              <div className="row">
                <div className="col-md-12 text-center">
                  <h1>Explore</h1>
                </div>
                <div className="clearfix"></div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <ExploreItems
                items={items}
                loading={loading}
                error={error}
                sortOption={sortOption}
                setSortOption={setSortOption}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Explore;
