import React from "react";

function Button({ text, type }) {
  return (
    <button className={type === "save" ? "save" : "cancel"}>
      {text}
    </button>
  );
}

export default Button;