import React from "react";
import Skeleton from "../UI/Skeleton";

const NewItemsSkeleton = ({ showCountdown = true }) => {
  return (
    <div className="nft__item">

      <div className="author_list_pp">
        <Skeleton
          width="50px"
          height="50px"
          borderRadius="50%"
        />
      </div>

      {showCountdown && (
        <div className="countdown__skeleton">
          <Skeleton
            width="110px"
            height="30px"
            borderRadius="20px"
          />
        </div>
      )}

      <div className="nft__item_wrap">
        <Skeleton
          width="100%"
          height="250px"
          borderRadius="10px"
        />
      </div>

      <div className="nft__item_info">
        <Skeleton
          width="65%"
          height="20px"
          borderRadius="5px"
        />

        <div className="skeleton__bottom">
          <Skeleton
            width="70px"
            height="15px"
            borderRadius="5px"
          />

          <Skeleton
            width="35px"
            height="15px"
            borderRadius="5px"
          />
        </div>
      </div>

    </div>
  );
};

export default NewItemsSkeleton;