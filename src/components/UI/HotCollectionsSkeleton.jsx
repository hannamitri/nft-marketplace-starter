import React from "react";
import Skeleton from "../UI/Skeleton";

 const HotCollectionsSkeleton = () => {
  return (
    <div className="nft_coll">
      <div className="nft_wrap">
        <Skeleton width="100%" height="250px" borderRadius="10px" />
      </div>
       <div className="nft_coll_pp">
        <Skeleton
          width="60px"
          height="60px"
          borderRadius="50%"
        />
      </div>

      <div className="nft_coll_info">
        <Skeleton
          width="60%"
          height="20px"
          borderRadius="5px"
        />

        <Skeleton
          width="30%"
          height="15px"
          borderRadius="5px"
        />
      </div>

    </div>
  );
};

export default HotCollectionsSkeleton;