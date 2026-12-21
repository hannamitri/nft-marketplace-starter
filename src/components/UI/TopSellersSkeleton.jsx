import React from "react";
import Skeleton from "../UI/Skeleton";

const TopSellersSkeleton = () => {
  return (
    <li>
      <div className="author_list_pp">
        <Skeleton
          width="50px"
          height="50px"
          borderRadius="50%"
        />
      </div>

      <div className="author_list_info">
        <Skeleton
          width="110px"
          height="18px"
          borderRadius="5px"
        />

        <Skeleton
          width="65px"
          height="14px"
          borderRadius="5px"
        />
      </div>
    </li>
  );
};

export default TopSellersSkeleton;