import React from "react";

const Skeleton = ({ width, height, borderRadius, backgroundColor }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        backgroundColor,
      }}
    ></div>
  );
};

export default Skeleton;
