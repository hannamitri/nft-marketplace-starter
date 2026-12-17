import React, { useEffect, useState } from "react";
import axios from "axios";
import SubHeader from "../images/subheader.jpg";
import ExploreItems from "../components/explore/ExploreItems";

const Explore = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;

    const fetchItems = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore"
        );
        if (!Array.isArray(response.data)) {
          throw new Error("Explore response must be an array.");
        }
        if (active) {
          setItems(response.data);
        }
      } catch {
        if (active) {
          setError("Unable to load explore items.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchItems();
    return () => {
      active = false;
    };
  }, []);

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

        <section aria-label="section" aria-busy={loading}>
          <div className="container">
            <div className="row">
              {error ? (
                <div className="col-12 text-center" role="alert">
                  {error}
                </div>
              ) : (
                <ExploreItems items={items} loading={loading} />
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Explore;
