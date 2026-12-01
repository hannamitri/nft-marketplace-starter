import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import axios from "axios";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections");

  useEffect(() => {
    async function getCollections() {
      try {
        const response = await axios.get("");
        setCollections(response.data);
      } catch (error) {
        setError("Could not load collections");
      } finally {
        setLoading(false);
      }
    }
    getCollections();
  }, []);

  if (loading) return <p>Loading collections...</p>;
  if (error) return <p> {error}</p>;

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {collections.map((collection) => (
            <div
              className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
              key={collection.id}
            >
              <div className="nft_coll">
                <div className="nft_wrap">
                  <Link to="/item-details">
                    <img
                      src={collection.image || nftImage}
                      className="lazy img-fluid"
                      alt={collection.name}
                    />
                  </Link>
                </div>

                <div className="nft_coll_pp">
                  <Link to="/author">
                    <img
                      className="lazy pp-coll"
                      src={collection.authorImage || AuthorImage}
                      alt=""
                    />
                  </Link>
                  <i className="fa fa-check"></i>
                </div>

                <div className="nft_coll_info">
                  <Link to="/explore">
                    <h4>{collection.name}</h4>
                  </Link>
                  <span>{collection.standard}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
