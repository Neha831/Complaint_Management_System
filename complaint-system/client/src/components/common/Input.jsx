import React from "react";

function Input({ label, name, value, onChange }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default Input;