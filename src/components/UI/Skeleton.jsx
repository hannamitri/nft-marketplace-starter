
import React from "react";

const Skeleton = ({
  width = "100%",
  height = "16px",
  borderRadius = "6px",
  className = "",
  style = {},
}) => {
  return (
    <div
      className={`skeleton-box ${className}`.trim()}
      aria-hidden="true"
      style={{
        width,
        height,
        borderRadius,
        ...style,
      }}
    />
  );
};

export default Skeleton;
