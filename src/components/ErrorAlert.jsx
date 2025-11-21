import React from "react";

const ErrorAlert = ({ message }) => {
  return (
    <div
      style={{
        backgroundColor: "#ffdddd",
        color: "#d8000c",
        padding: "10px",
        margin: "10px 0",
        borderRadius: "5px",
      }}
    >
      {message}
    </div>
  );
};

export default ErrorAlert;
