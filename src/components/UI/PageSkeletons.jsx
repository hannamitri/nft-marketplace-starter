import React from "react";
import Skeleton from "./Skeleton";

const SkeletonSectionHeading = () => (
  <div className="page-skeleton__heading">
    <Skeleton width="34%" height="26px" />
    <Skeleton width="60px" height="3px" />
  </div>
);

const SkeletonCard = () => (
  <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12">
    <div className="page-skeleton__card">
      <Skeleton width="100%" height="180px" borderRadius="12px" />
      <div className="page-skeleton__card-copy">
        <Skeleton width="65%" height="16px" />
        <Skeleton width="35%" height="13px" />
      </div>
    </div>
  </div>
);

export const HomeSkeleton = () => (
  <div
    className="page-skeleton page-skeleton--overlay home-skeleton"
    role="status"
    aria-busy="true"
    aria-label="Loading home page"
  >
    <section className="home-skeleton__hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 home-skeleton__copy">
            <Skeleton width="45%" height="16px" />
            <Skeleton width="75%" height="38px" />
            <Skeleton width="90%" height="14px" />
            <Skeleton width="82%" height="14px" />
            <Skeleton width="105px" height="42px" borderRadius="4px" />
          </div>
          <div className="col-md-6">
            <Skeleton width="100%" height="320px" borderRadius="12px" />
          </div>
        </div>
      </div>
    </section>

    <section className="home-skeleton__features">
      <div className="container">
        <div className="row">
          {[0, 1, 2].map((item) => (
            <div className="col-lg-4 col-md-6 mb-sm-30" key={item}>
              <div className="page-skeleton__feature">
                <Skeleton width="42px" height="42px" borderRadius="50%" />
                <Skeleton width="60%" height="18px" />
                <Skeleton width="100%" height="12px" />
                <Skeleton width="82%" height="12px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {[0, 1].map((section) => (
      <section className="home-skeleton__section" key={section}>
        <div className="container">
          <SkeletonSectionHeading />
          <div className="row">
            {[0, 1, 2, 3].map((card) => (
              <SkeletonCard key={card} />
            ))}
          </div>
        </div>
      </section>
    ))}

    <section className="home-skeleton__section">
      <div className="container">
        <SkeletonSectionHeading />
        <div className="row">
          {[0, 1, 2, 3, 4, 5].map((seller) => (
            <div className="col-lg-4 col-md-6" key={seller}>
              <div className="page-skeleton__seller">
                <Skeleton width="50px" height="50px" borderRadius="50%" />
                <div>
                  <Skeleton width="100px" height="14px" />
                  <Skeleton width="60px" height="12px" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="home-skeleton__section">
      <div className="container">
        <SkeletonSectionHeading />
        <div className="row">
          {[0, 1, 2, 3, 4, 5].map((category) => (
            <div className="col-md-2 col-sm-4 col-6 mb-sm-30" key={category}>
              <div className="page-skeleton__category">
                <Skeleton width="36px" height="36px" borderRadius="50%" />
                <Skeleton width="70%" height="14px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export const ExploreSkeleton = () => (
  <div
    className="page-skeleton page-skeleton--overlay explore-skeleton"
    role="status"
    aria-busy="true"
    aria-label="Loading explore page"
  >
    <section className="explore-skeleton__banner">
      <Skeleton width="140px" height="32px" />
    </section>
    <section className="explore-skeleton__content">
      <div className="container">
        <Skeleton width="180px" height="40px" />
        <div className="row">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((card) => (
            <SkeletonCard key={card} />
          ))}
        </div>
        <div className="explore-skeleton__load-more">
          <Skeleton width="120px" height="42px" borderRadius="4px" />
        </div>
      </div>
    </section>
  </div>
);
