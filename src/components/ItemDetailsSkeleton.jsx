
import React from "react";
import "../css/components/ItemDetails.css";

const ItemDetailsSkeleton = () => {
  return (
    <section aria-label="Loading item details" className="mt90 sm-mt-0">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <div className="skeleton detail-skeleton-image"></div>
          </div>

          <div className="col-md-6">
            <div className="skeleton detail-skeleton-title"></div>

            <div className="detail-skeleton-counts">
              <div className="skeleton detail-skeleton-count"></div>
              <div className="skeleton detail-skeleton-count"></div>
            </div>

            <div className="skeleton detail-skeleton-description"></div>
            <div className="skeleton detail-skeleton-description short"></div>

            <div className="detail-skeleton-people">
              <div>
                <div className="skeleton detail-skeleton-heading"></div>
                <div className="skeleton detail-skeleton-person"></div>
              </div>
              <div>
                <div className="skeleton detail-skeleton-heading"></div>
                <div className="skeleton detail-skeleton-person"></div>
              </div>
            </div>

            <div className="skeleton detail-skeleton-price"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItemDetailsSkeleton;
