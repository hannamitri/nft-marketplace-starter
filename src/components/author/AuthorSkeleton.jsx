import React from "react";
import Skeleton from "../UI/Skeleton";

const AuthorSkeleton = () => (
  <>
    <div role="status" className="visually-hidden">Loading author...</div>
    <div className="col-md-12" aria-hidden="true">
      <div className="d_profile de-flex">
        <div className="de-flex-col">
          <div className="profile_avatar">
            <Skeleton width="150px" height="150px" borderRadius="50%" />
            <div className="profile_name">
              <div>
                <Skeleton width="180px" height="24px" borderRadius="4px" />
                <br />
                <Skeleton width="120px" height="16px" borderRadius="4px" />
                <br />
                <Skeleton width="160px" height="16px" borderRadius="4px" />
              </div>
            </div>
          </div>
        </div>
        <div className="profile_follow de-flex">
          <div className="de-flex-col">
            <div className="profile_follower">
              <Skeleton width="100px" height="16px" borderRadius="4px" />
            </div>
            <Skeleton width="90px" height="40px" borderRadius="4px" />
          </div>
        </div>
      </div>
      <div className="de_tab tab_simple">
        <div className="de_tab_content">
          <div className="tab-1">
            <div className="row">
              {Array.from({ length: 4 }, (_, index) => (
                <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
                  <div className="nft__item">
                    <div className="author_list_pp">
                      <Skeleton width="50px" height="50px" borderRadius="50%" />
                    </div>
                    <div className="nft__item_wrap">
                      <Skeleton width="100%" height="200px" borderRadius="8px" />
                    </div>
                    <div className="nft__item_info">
                      <Skeleton width="70%" height="18px" borderRadius="4px" />
                      <br />
                      <Skeleton width="35%" height="16px" borderRadius="4px" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default AuthorSkeleton;
