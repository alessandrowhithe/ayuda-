import React from "react";

const ToastLogin = ({ type, message }) => {
  const bg = type === "success" ? "#4caf50" : "#f44336";
  return (
    <div
      style={{
        background: bg,
        color: "#fff",
        padding: "10px 20px",
        borderRadius: "5px",
        margin: "10px 0",
        textAlign: "center",
        fontWeight: "bold",
      }}
    >
      {message}
    </div>
  );
};

export default ToastLogin;